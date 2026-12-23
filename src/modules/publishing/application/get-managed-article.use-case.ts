import type { UseCase } from '@/application/use-case';
import { type ManagedArticle, PublishingError } from '../domain/managed-article';
import type { PublishingRepository } from './ports/publishing.repository';

/** One article in any status. Throws NOT_FOUND when there is none with the slug. */
export class GetManagedArticleUseCase implements UseCase<{ slug: string }, ManagedArticle> {
  constructor(private readonly repository: PublishingRepository) {}

  async execute({ slug }: { slug: string }): Promise<ManagedArticle> {
    const article = await this.repository.findBySlug(slug);
    if (!article) throw new PublishingError('NOT_FOUND', `No article with slug "${slug}".`);
    return article;
  }
}
