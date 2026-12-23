import { randomUUID } from 'node:crypto';
import type { ArticleData } from './managed-article';
import { PublishingError } from './managed-article';

/** What a new article brings: every stored value except the ones with a default. */
export type NewArticle = Omit<
  ArticleData,
  'publishedAt' | 'author' | 'cover' | 'youtubeVideoId' | 'seoTitle' | 'seoDescription'
> &
  Partial<
    Pick<
      ArticleData,
      'publishedAt' | 'author' | 'cover' | 'youtubeVideoId' | 'seoTitle' | 'seoDescription'
    >
  >;

/**
 * An article being written or changed. It keeps the one rule the database also checks: a published
 * article has a publish date. Publishing without one dates it to now, so the request never fails
 * on the constraint.
 */
export class Article {
  private constructor(
    private readonly identity: string,
    private values: ArticleData,
  ) {}

  /** A new article, with its id. `now` dates it when it is published without a date. */
  static create(input: NewArticle, now: Date): Article {
    return new Article(
      randomUUID(),
      dated(
        {
          ...input,
          publishedAt: input.publishedAt ?? null,
          author: input.author ?? null,
          cover: input.cover ?? null,
          youtubeVideoId: input.youtubeVideoId ?? null,
          seoTitle: input.seoTitle ?? null,
          seoDescription: input.seoDescription ?? null,
        },
        now,
      ),
    );
  }

  /** An article read back from storage. The data is trusted, so nothing is checked or changed. */
  static restore(id: string, data: ArticleData): Article {
    return new Article(id, data);
  }

  /** Changes only the fields given. Lists (tags, sources) are replaced whole. */
  change(patch: Partial<ArticleData>, now: Date): void {
    if (Object.keys(patch).length === 0) {
      throw new PublishingError('INVALID', 'Nothing to update.');
    }
    this.values = dated({ ...this.values, ...patch }, now);
  }

  get id(): string {
    return this.identity;
  }

  get slug(): string {
    return this.values.slug;
  }

  get status(): ArticleData['status'] {
    return this.values.status;
  }

  get publishedAt(): Date | null {
    return this.values.publishedAt;
  }

  /** Every stored value, for the repository. */
  toData(): ArticleData {
    return { ...this.values };
  }
}

function dated(data: ArticleData, now: Date): ArticleData {
  return data.status === 'published' && !data.publishedAt ? { ...data, publishedAt: now } : data;
}
