import type { Clock } from '@/application/ports/clock';
import type { UseCase } from '@/application/use-case';
import type { ArticleSummary } from '../domain/article';
import type { NewsRepository } from './ports/news.repository';
import { RELATED_COUNT } from './related-count';

/** Stories that mention every one of the names, for example both fighters of a fight. */
export class GetArticlesMentioningUseCase implements UseCase<
  { words: readonly string[] },
  ArticleSummary[]
> {
  constructor(
    private readonly repository: NewsRepository,
    private readonly clock: Clock,
  ) {}

  async execute({ words }: { words: readonly string[] }): Promise<ArticleSummary[]> {
    if (words.length === 0) return [];
    return this.repository.listMentioning(words, this.clock.now(), RELATED_COUNT);
  }
}
