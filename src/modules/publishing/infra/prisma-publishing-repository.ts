import { Prisma, type PrismaClient } from '@/generated/prisma/client';
import { parseSources } from '@/modules/news/domain/sources';
import type { PublishingRepository } from '../application/ports/publishing.repository';
import type { Article } from '../domain/article';
import { type ListArticlesQuery, nameFromSlug } from '../domain/article-input';
import { type ArticleData, type ManagedArticle, PublishingError } from '../domain/managed-article';

const select = {
  id: true,
  slug: true,
  title: true,
  dek: true,
  body: true,
  status: true,
  publishedAt: true,
  featured: true,
  coverImageUrl: true,
  coverImageAlt: true,
  coverImageCredit: true,
  youtubeVideoId: true,
  videoOrientation: true,
  sources: true,
  seoTitle: true,
  seoDescription: true,
  createdAt: true,
  updatedAt: true,
  category: { select: { slug: true } },
  author: { select: { slug: true } },
  tags: {
    select: { tag: { select: { slug: true, name: true } } },
    orderBy: { tag: { slug: 'asc' } },
  },
} satisfies Prisma.ArticleSelect;

type Row = Prisma.ArticleGetPayload<{ select: typeof select }>;
type Tx = Prisma.TransactionClient;

/** Adapter: PublishingRepository on Postgres through Prisma. */
export class PrismaPublishingRepository implements PublishingRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async list(query: ListArticlesQuery) {
    const where: Prisma.ArticleWhereInput = {
      status: query.status,
      category: query.category ? { slug: query.category } : undefined,
      tags: query.tag ? { some: { tag: { slug: query.tag } } } : undefined,
      OR: query.q
        ? [
            { slug: { contains: query.q, mode: 'insensitive' } },
            { title: { contains: query.q, mode: 'insensitive' } },
          ]
        : undefined,
    };
    const [rows, total] = await Promise.all([
      this.prisma.article.findMany({
        where,
        select,
        orderBy: [{ publishedAt: { sort: 'desc', nulls: 'first' } }, { createdAt: 'desc' }],
        take: query.limit,
        skip: query.offset,
      }),
      this.prisma.article.count({ where }),
    ]);
    return { items: rows.map(toManaged), total };
  }

  async findBySlug(slug: string) {
    const row = await this.prisma.article.findUnique({ where: { slug }, select });
    return row ? toManaged(row) : null;
  }

  create(article: Article) {
    const data = article.toData();
    return this.write(async (tx) => {
      const refs = await resolveRefs(tx, data);
      await tx.article.create({ data: { id: article.id, ...columns(data), ...refs.connect } });
      await linkTags(tx, article.id, refs.tagIds);
      return article.id;
    });
  }

  update(article: Article) {
    const { id } = article;
    const data = article.toData();
    return this.write(async (tx) => {
      const refs = await resolveRefs(tx, data);
      await tx.article.update({
        where: { id },
        data: {
          ...columns(data),
          ...refs.connect,
          author: refs.connect.author ?? { disconnect: true },
        },
      });
      await tx.articleTag.deleteMany({ where: { articleId: id } });
      await linkTags(tx, id, refs.tagIds);
      return id;
    });
  }

  async delete(slug: string) {
    const { count } = await this.prisma.article.deleteMany({ where: { slug } });
    return count > 0;
  }

  listCategories() {
    return this.prisma.category.findMany({
      select: { slug: true, name: true, position: true },
      orderBy: [{ position: { sort: 'asc', nulls: 'last' } }, { slug: 'asc' }],
    });
  }

  /** Runs the write in a transaction, maps unique violations, returns the fresh row. */
  private async write(run: (tx: Tx) => Promise<string>): Promise<ManagedArticle> {
    try {
      const id = await this.prisma.$transaction(run);
      return toManaged(await this.prisma.article.findUniqueOrThrow({ where: { id }, select }));
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new PublishingError('SLUG_TAKEN', 'Another article already uses this slug.');
      }
      throw error;
    }
  }
}

function columns(data: ArticleData) {
  return {
    slug: data.slug,
    title: data.title,
    dek: data.dek,
    body: data.body,
    status: data.status,
    publishedAt: data.publishedAt,
    featured: data.featured,
    coverImageUrl: data.cover?.url ?? null,
    coverImageAlt: data.cover?.alt ?? null,
    coverImageCredit: data.cover?.credit ?? null,
    youtubeVideoId: data.youtubeVideoId,
    videoOrientation: data.videoOrientation,
    sources: data.sources.map((s) => (s.url ? { label: s.label, url: s.url } : { label: s.label })),
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
  } satisfies Partial<Prisma.ArticleCreateInput>;
}

async function resolveRefs(tx: Tx, data: ArticleData) {
  const category = await tx.category.findUnique({
    where: { slug: data.category },
    select: { id: true },
  });
  if (!category)
    throw new PublishingError('UNKNOWN_CATEGORY', `No category with slug "${data.category}".`);

  let author: { connect: { id: string } } | undefined;
  if (data.author) {
    const row = await tx.author.findUnique({ where: { slug: data.author }, select: { id: true } });
    if (!row) throw new PublishingError('UNKNOWN_AUTHOR', `No author with slug "${data.author}".`);
    author = { connect: { id: row.id } };
  }

  const tagIds: string[] = [];
  const seen = new Set<string>();
  for (const tag of data.tags) {
    if (seen.has(tag.slug)) continue;
    seen.add(tag.slug);
    const row = await tx.tag.upsert({
      where: { slug: tag.slug },
      // An explicit name renames an existing tag; a bare slug never does.
      update: tag.name ? { name: tag.name } : {},
      create: { slug: tag.slug, name: tag.name ?? nameFromSlug(tag.slug) },
      select: { id: true },
    });
    tagIds.push(row.id);
  }

  return { connect: { category: { connect: { id: category.id } }, author }, tagIds };
}

async function linkTags(tx: Tx, articleId: string, tagIds: string[]) {
  if (tagIds.length)
    await tx.articleTag.createMany({ data: tagIds.map((tagId) => ({ articleId, tagId })) });
}

function toManaged(row: Row): ManagedArticle {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    dek: row.dek,
    body: row.body,
    status: row.status,
    publishedAt: row.publishedAt,
    featured: row.featured,
    category: row.category.slug,
    author: row.author?.slug ?? null,
    tags: row.tags.map(({ tag }) => tag),
    cover: row.coverImageUrl
      ? { url: row.coverImageUrl, alt: row.coverImageAlt ?? '', credit: row.coverImageCredit }
      : null,
    youtubeVideoId: row.youtubeVideoId,
    videoOrientation: row.videoOrientation,
    sources: parseSources(row.sources),
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}
