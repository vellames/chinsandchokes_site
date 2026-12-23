import type { UseCase } from '@/application/use-case';
import type { CategoryRef } from '../domain/article';
import type { NewsRepository } from './ports/news.repository';

/** The categories of the menu, in their order. */
export class GetNavigationUseCase implements UseCase<void, CategoryRef[]> {
  constructor(private readonly repository: NewsRepository) {}

  execute(): Promise<CategoryRef[]> {
    return this.repository.listNavigationCategories();
  }
}
