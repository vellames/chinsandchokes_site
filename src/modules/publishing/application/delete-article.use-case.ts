import type { UseCase } from '@/application/use-case';
import { PublishingError } from '../domain/managed-article';
import type { PublishingRepository } from './ports/publishing.repository';

/** Removes an article for good. Throws NOT_FOUND when there is none with the slug. */
export class DeleteArticleUseCase implements UseCase<{ slug: string }, void> {
  constructor(private readonly repository: PublishingRepository) {}

  async execute({ slug }: { slug: string }): Promise<void> {
    if (!(await this.repository.delete(slug))) {
      throw new PublishingError('NOT_FOUND', `No article with slug "${slug}".`);
    }
  }
}
