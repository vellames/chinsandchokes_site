import type { Clock } from '@/application/ports/clock';
import type { UseCase } from '@/application/use-case';
import { isValidSlug } from '@/core/slug';
import type { Article, ArticleSummary } from '../domain/article';
import type { NewsRepository } from './ports/news.repository';
import { RELATED_COUNT } from './related-count';

export interface ArticleOutput {
  readonly article: Article;
  readonly related: readonly ArticleSummary[];
}

/** A published article with other stories to read next. Null when it is not visible. */
export class GetArticleUseCase implements UseCase<{ slug: string }, ArticleOutput | null> {
  constructor(
    private readonly repository: NewsRepository,
    private readonly clock: Clock,
  ) {}

  async execute({ slug }: { slug: string }): Promise<ArticleOutput | null> {
    if (!isValidSlug(slug)) return null;
    const now = this.clock.now();
    const article = await this.repository.findArticle(slug, now);
    if (!article) return null;
    const related = await this.repository.listRelated(article, now, RELATED_COUNT);
    return { article, related };
  }
}
