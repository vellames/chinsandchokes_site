import { type Page, pageWindow, toPage } from '@/application/pagination';
import type { Clock } from '@/application/ports/clock';
import type { UseCase } from '@/application/use-case';
import { isValidSlug } from '@/core/slug';
import type { ArticleSummary, Category } from '../domain/article';
import { LIST_PAGE_SIZE } from './list-page-size';
import type { NewsRepository } from './ports/news.repository';

export interface CategoryPageInput {
  readonly slug: string;
  readonly page: number;
}

export interface CategoryPageOutput {
  readonly category: Category;
  readonly articles: Page<ArticleSummary>;
}

/** One page of a category. Null for an unknown category or a page past the end. */
export class GetCategoryPageUseCase implements UseCase<
  CategoryPageInput,
  CategoryPageOutput | null
> {
  constructor(
    private readonly repository: NewsRepository,
    private readonly clock: Clock,
  ) {}

  async execute({ slug, page }: CategoryPageInput): Promise<CategoryPageOutput | null> {
    if (!isValidSlug(slug)) return null;
    const category = await this.repository.findCategory(slug);
    if (!category) return null;
    const result = await this.repository.listByCategory(slug, {
      now: this.clock.now(),
      ...pageWindow(page, LIST_PAGE_SIZE),
    });
    const articles = toPage(result, page, LIST_PAGE_SIZE);
    return articles ? { category, articles } : null;
  }
}
