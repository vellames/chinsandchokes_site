import { type Page, pageWindow, toPage } from '@/application/pagination';
import type { Clock } from '@/application/ports/clock';
import type { UseCase } from '@/application/use-case';
import type { ArticleSummary } from '../domain/article';
import { LIST_PAGE_SIZE } from './list-page-size';
import type { NewsRepository } from './ports/news.repository';

/** One page of every story, newest first. Null past the last page. */
export class GetLatestPageUseCase implements UseCase<
  { page: number },
  Page<ArticleSummary> | null
> {
  constructor(
    private readonly repository: NewsRepository,
    private readonly clock: Clock,
  ) {}

  async execute({ page }: { page: number }): Promise<Page<ArticleSummary> | null> {
    const result = await this.repository.listLatest({
      now: this.clock.now(),
      ...pageWindow(page, LIST_PAGE_SIZE),
    });
    return toPage(result, page, LIST_PAGE_SIZE);
  }
}
