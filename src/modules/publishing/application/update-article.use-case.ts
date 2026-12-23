import type { Clock } from '@/application/ports/clock';
import type { UseCase } from '@/application/use-case';
import { Article } from '../domain/article';
import type { UpdateArticleInput } from '../domain/article-input';
import { type ArticleData, type ManagedArticle, PublishingError } from '../domain/managed-article';
import type { PublishingRepository } from './ports/publishing.repository';

export interface UpdateArticleInputWithSlug {
  /** The slug the article has now. */
  readonly slug: string;
  readonly patch: UpdateArticleInput;
}

/** Changes only the fields given. Throws NOT_FOUND when there is no article with the slug. */
export class UpdateArticleUseCase implements UseCase<UpdateArticleInputWithSlug, ManagedArticle> {
  constructor(
    private readonly repository: PublishingRepository,
    private readonly clock: Clock,
  ) {}

  async execute({ slug, patch }: UpdateArticleInputWithSlug): Promise<ManagedArticle> {
    const current = await this.repository.findBySlug(slug);
    if (!current) throw new PublishingError('NOT_FOUND', `No article with slug "${slug}".`);
    const article = Article.restore(current.id, stored(current));
    article.change(patch, this.clock.now());
    return this.repository.update(article);
  }
}

function stored(article: ManagedArticle): ArticleData {
  return {
    slug: article.slug,
    title: article.title,
    dek: article.dek,
    body: article.body,
    status: article.status,
    publishedAt: article.publishedAt,
    featured: article.featured,
    category: article.category,
    author: article.author,
    tags: article.tags,
    cover: article.cover,
    youtubeVideoId: article.youtubeVideoId,
    videoOrientation: article.videoOrientation,
    sources: article.sources,
    seoTitle: article.seoTitle,
    seoDescription: article.seoDescription,
  };
}
