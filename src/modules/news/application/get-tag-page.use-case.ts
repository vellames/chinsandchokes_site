import { type Page, pageWindow, toPage } from '@/application/pagination';
import type { Clock } from '@/application/ports/clock';
import type { UseCase } from '@/application/use-case';
import { isValidSlug } from '@/core/slug';
import type { ArticleSummary, TagRef } from '../domain/article';
import { LIST_PAGE_SIZE } from './list-page-size';
import type { NewsRepository } from './ports/news.repository';

export interface TagPageInput {
  readonly slug: string;
  readonly page: number;
}

export interface TagPageOutput {
  readonly tag: TagRef;
  readonly articles: Page<ArticleSummary>;
}

/** One page of a tag. Null for an unknown tag or a page past the end. */
export class GetTagPageUseCase implements UseCase<TagPageInput, TagPageOutput | null> {
  constructor(
    private readonly repository: NewsRepository,
    private readonly clock: Clock,
  ) {}

  async execute({ slug, page }: TagPageInput): Promise<TagPageOutput | null> {
    if (!isValidSlug(slug)) return null;
    const tag = await this.repository.findTag(slug);
    if (!tag) return null;
    const result = await this.repository.listByTag(slug, {
      now: this.clock.now(),
      ...pageWindow(page, LIST_PAGE_SIZE),
    });
    const articles = toPage(result, page, LIST_PAGE_SIZE);
    return articles ? { tag, articles } : null;
  }
}
