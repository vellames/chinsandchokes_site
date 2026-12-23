import type { PublishingRepository } from '../application/ports/publishing.repository';
import type { Article } from '../domain/article';
import { type ListArticlesQuery, nameFromSlug } from '../domain/article-input';
import { type ArticleData, type ManagedArticle, PublishingError } from '../domain/managed-article';

/** In-memory PublishingRepository for use-case tests. */
export class InMemoryPublishingRepository implements PublishingRepository {
  readonly articles = new Map<string, ManagedArticle>();
  readonly tags = new Map<string, string>();

  constructor(
    readonly categories: string[] = ['news'],
    readonly authors: string[] = [],
  ) {}

  async list(query: ListArticlesQuery) {
    const all = [...this.articles.values()].filter(
      (a) =>
        (!query.status || a.status === query.status) &&
        (!query.category || a.category === query.category) &&
        (!query.tag || a.tags.some((t) => t.slug === query.tag)) &&
        (!query.q || `${a.slug} ${a.title}`.toLowerCase().includes(query.q.toLowerCase())),
    );
    return { items: all.slice(query.offset, query.offset + query.limit), total: all.length };
  }

  async findBySlug(slug: string) {
    return [...this.articles.values()].find((a) => a.slug === slug) ?? null;
  }

  async create(article: Article) {
    return this.save(article.id, article.toData(), new Date());
  }

  async update(article: Article) {
    const current = this.articles.get(article.id);
    if (!current) throw new PublishingError('NOT_FOUND', 'gone');
    return this.save(article.id, article.toData(), current.createdAt);
  }

  async delete(slug: string) {
    const article = await this.findBySlug(slug);
    return article ? this.articles.delete(article.id) : false;
  }

  async listCategories() {
    return this.categories.map((slug, position) => ({ slug, name: nameFromSlug(slug), position }));
  }

  private save(id: string, data: ArticleData, createdAt: Date): ManagedArticle {
    if (!this.categories.includes(data.category))
      throw new PublishingError('UNKNOWN_CATEGORY', data.category);
    if (data.author && !this.authors.includes(data.author))
      throw new PublishingError('UNKNOWN_AUTHOR', data.author);
    if ([...this.articles.values()].some((a) => a.slug === data.slug && a.id !== id)) {
      throw new PublishingError('SLUG_TAKEN', data.slug);
    }
    if (data.status === 'published' && !data.publishedAt)
      throw new Error('constraint: published needs publishedAt');
    const tags = data.tags.map((t) => {
      const name = t.name ?? this.tags.get(t.slug) ?? nameFromSlug(t.slug);
      this.tags.set(t.slug, name);
      return { slug: t.slug, name };
    });
    const article: ManagedArticle = { ...data, tags, id, createdAt, updatedAt: new Date() };
    this.articles.set(id, article);
    return article;
  }
}
