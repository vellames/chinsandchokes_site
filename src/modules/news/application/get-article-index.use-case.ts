import type { Clock } from '@/application/ports/clock';
import type { UseCase } from '@/application/use-case';
import type { NewsRepository } from './ports/news.repository';

export interface ArticleIndexEntry {
  readonly slug: string;
  readonly updatedAt: Date;
}

/** Address and last update of every visible article, for the sitemap. */
export class GetArticleIndexUseCase implements UseCase<void, ArticleIndexEntry[]> {
  constructor(
    private readonly repository: NewsRepository,
    private readonly clock: Clock,
  ) {}

  execute(): Promise<ArticleIndexEntry[]> {
    return this.repository.listArticleIndex(this.clock.now());
  }
}
