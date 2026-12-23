import type { Clock } from '@/application/ports/clock';
import type { UseCase } from '@/application/use-case';
import type { ArticleSummary } from '../domain/article';
import type { NewsRepository } from './ports/news.repository';

export const FEED_SIZE = 30;

/** The newest stories, for the RSS feed. */
export class GetFeedUseCase implements UseCase<void, ArticleSummary[]> {
  constructor(
    private readonly repository: NewsRepository,
    private readonly clock: Clock,
  ) {}

  async execute(): Promise<ArticleSummary[]> {
    const { items } = await this.repository.listLatest({
      now: this.clock.now(),
      limit: FEED_SIZE,
      offset: 0,
    });
    return items;
  }
}
