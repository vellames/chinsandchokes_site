import type { ArticleStatus } from './article-input';

/** An article as the publishing API returns it: every field, any status. */
export interface ManagedArticle {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly dek: string;
  readonly body: string;
  readonly status: ArticleStatus;
  readonly publishedAt: Date | null;
  readonly featured: boolean;
  readonly category: string;
  readonly author: string | null;
  readonly tags: readonly { slug: string; name: string }[];
  readonly cover: { url: string; alt: string; credit: string | null } | null;
  readonly youtubeVideoId: string | null;
  readonly videoOrientation: 'landscape' | 'portrait';
  readonly sources: readonly { label: string; url: string | null }[];
  readonly seoTitle: string | null;
  readonly seoDescription: string | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

/** The full set of values stored for an article (what create writes and update merges into). */
export type ArticleData = Omit<ManagedArticle, 'id' | 'tags' | 'createdAt' | 'updatedAt'> & {
  readonly tags: readonly { slug: string; name: string | null }[];
};

export type PublishingErrorCode =
  'NOT_FOUND' | 'SLUG_TAKEN' | 'UNKNOWN_CATEGORY' | 'UNKNOWN_AUTHOR' | 'INVALID';

export class PublishingError extends Error {
  constructor(
    readonly code: PublishingErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'PublishingError';
  }
}
