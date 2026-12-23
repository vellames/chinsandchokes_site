import type { UseCase } from '@/application/use-case';
import type { ListArticlesQuery } from '../domain/article-input';
import type { ManagedArticle } from '../domain/managed-article';
import type { PublishingRepository } from './ports/publishing.repository';

export interface ListArticlesOutput {
  readonly items: readonly ManagedArticle[];
  readonly total: number;
  readonly limit: number;
  readonly offset: number;
}

/** Articles in any status, with the filters and the window that were asked for. */
export class ListArticlesUseCase implements UseCase<ListArticlesQuery, ListArticlesOutput> {
  constructor(private readonly repository: PublishingRepository) {}

  async execute(query: ListArticlesQuery): Promise<ListArticlesOutput> {
    const { items, total } = await this.repository.list(query);
    return { items, total, limit: query.limit, offset: query.offset };
  }
}
