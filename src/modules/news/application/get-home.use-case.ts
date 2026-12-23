import type { Clock } from '@/application/ports/clock';
import type { UseCase } from '@/application/use-case';
import type { ArticleSummary } from '../domain/article';
import type { NewsRepository } from './ports/news.repository';

export const HOME_LATEST_COUNT = 9;

export interface HomeOutput {
  /** Lead story: the newest featured article, else the newest article. */
  readonly lead: ArticleSummary | null;
  /** The next articles after the lead (never repeats it). */
  readonly latest: readonly ArticleSummary[];
  /** True when there are more articles than the home page shows. */
  readonly hasMore: boolean;
}

/** The stories of the home page. */
export class GetHomeUseCase implements UseCase<void, HomeOutput> {
  constructor(
    private readonly repository: NewsRepository,
    private readonly clock: Clock,
  ) {}

  async execute(): Promise<HomeOutput> {
    const now = this.clock.now();
    const featured = await this.repository.findFeatured(now);
    const excludeIds = featured ? [featured.id] : [];
    // One extra row tells whether there is more to read.
    const wanted = HOME_LATEST_COUNT + (featured ? 0 : 1);
    const { items } = await this.repository.listLatest({
      now,
      limit: wanted + 1,
      offset: 0,
      excludeIds,
    });
    const lead = featured ?? items[0] ?? null;
    const rest = featured ? items : items.slice(1);
    return {
      lead,
      latest: rest.slice(0, HOME_LATEST_COUNT),
      hasMore: rest.length > HOME_LATEST_COUNT,
    };
  }
}
