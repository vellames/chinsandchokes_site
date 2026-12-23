import type { Clock } from '@/application/ports/clock';
import type { UseCase } from '@/application/use-case';
import { Article } from '../domain/article';
import type { CreateArticleInput } from '../domain/article-input';
import type { ManagedArticle } from '../domain/managed-article';
import type { PublishingRepository } from './ports/publishing.repository';

/** Creates an article: a draft unless the status says otherwise. */
export class CreateArticleUseCase implements UseCase<CreateArticleInput, ManagedArticle> {
  constructor(
    private readonly repository: PublishingRepository,
    private readonly clock: Clock,
  ) {}

  execute(input: CreateArticleInput): Promise<ManagedArticle> {
    return this.repository.create(Article.create(input, this.clock.now()));
  }
}
