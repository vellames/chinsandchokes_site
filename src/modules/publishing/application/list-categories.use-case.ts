import type { UseCase } from '@/application/use-case';
import type { PublishingRepository } from './ports/publishing.repository';

export interface CategoryOutput {
  readonly slug: string;
  readonly name: string;
  readonly position: number | null;
}

/** Every category an article can be filed under. */
export class ListCategoriesUseCase implements UseCase<void, CategoryOutput[]> {
  constructor(private readonly repository: PublishingRepository) {}

  execute(): Promise<CategoryOutput[]> {
    return this.repository.listCategories();
  }
}
