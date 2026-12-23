import type { ListArticlesQuery } from '../domain/article-input';
import type { ArticleData, ManagedArticle } from '../domain/managed-article';

/**
 * Port: read and write articles in any status. Writes resolve category/author/tag slugs and throw
 * PublishingError (UNKNOWN_CATEGORY, UNKNOWN_AUTHOR, SLUG_TAKEN) when they cannot.
 * Tags that do not exist yet are created.
 */
export interface PublishingRepository {
  list(query: ListArticlesQuery): Promise<{ items: ManagedArticle[]; total: number }>;
  findBySlug(slug: string): Promise<ManagedArticle | null>;
  create(data: ArticleData): Promise<ManagedArticle>;
  /** Replaces every stored value of the article with this id (tags included). */
  update(id: string, data: ArticleData): Promise<ManagedArticle>;
  /** Hard delete; false when no article has this slug. */
  delete(slug: string): Promise<boolean>;
  listCategories(): Promise<{ slug: string; name: string; position: number | null }[]>;
}
