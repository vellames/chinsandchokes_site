import type {
  CreateArticleInput,
  ListArticlesQuery,
  UpdateArticleInput,
} from '../domain/article-input';
import { type ArticleData, type ManagedArticle, PublishingError } from '../domain/managed-article';
import type { PublishingRepository } from './publishing-repository';

export interface Deps {
  readonly repository: PublishingRepository;
  readonly clock: () => Date;
}

/** Use cases of the publishing API (list, read, create, update, delete articles). */
export function createPublishingService({ repository, clock }: Deps) {
  /** Published needs a publish date (DB constraint): default it to now instead of failing. */
  function withPublishDate(data: ArticleData): ArticleData {
    return data.status === 'published' && !data.publishedAt
      ? { ...data, publishedAt: clock() }
      : data;
  }

  return {
    async list(query: ListArticlesQuery) {
      const { items, total } = await repository.list(query);
      return { items, total, limit: query.limit, offset: query.offset };
    },

    async get(slug: string): Promise<ManagedArticle> {
      const article = await repository.findBySlug(slug);
      if (!article) throw new PublishingError('NOT_FOUND', `No article with slug "${slug}".`);
      return article;
    },

    async create(input: CreateArticleInput): Promise<ManagedArticle> {
      return repository.create(
        withPublishDate({
          ...input,
          publishedAt: input.publishedAt ?? null,
          author: input.author ?? null,
          cover: input.cover ?? null,
          youtubeVideoId: input.youtubeVideoId ?? null,
          seoTitle: input.seoTitle ?? null,
          seoDescription: input.seoDescription ?? null,
        }),
      );
    },

    async update(slug: string, patch: UpdateArticleInput): Promise<ManagedArticle> {
      const current = await this.get(slug);
      const stored: ArticleData = {
        slug: current.slug,
        title: current.title,
        dek: current.dek,
        body: current.body,
        status: current.status,
        publishedAt: current.publishedAt,
        featured: current.featured,
        category: current.category,
        author: current.author,
        tags: current.tags,
        cover: current.cover,
        youtubeVideoId: current.youtubeVideoId,
        videoOrientation: current.videoOrientation,
        sources: current.sources,
        seoTitle: current.seoTitle,
        seoDescription: current.seoDescription,
      };
      return repository.update(current.id, withPublishDate({ ...stored, ...patch }));
    },

    async remove(slug: string): Promise<void> {
      if (!(await repository.delete(slug)))
        throw new PublishingError('NOT_FOUND', `No article with slug "${slug}".`);
    },

    listCategories() {
      return repository.listCategories();
    },
  };
}

export type PublishingService = ReturnType<typeof createPublishingService>;
