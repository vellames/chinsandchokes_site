import type { Page } from '@/application/pagination';
import type { Article, ArticleSummary } from '../domain/article';

/** A published story as a list shows it. */
export const aSummary = (extra: Partial<ArticleSummary> = {}): ArticleSummary => ({
  id: '11111111-1111-4111-8111-111111111111',
  slug: 'gane-keeps-belt',
  title: 'Gane keeps the belt',
  dek: 'A split decision in Paris.',
  cover: null,
  video: null,
  category: { slug: 'news', name: 'News' },
  authorName: null,
  publishedAt: new Date('2026-12-01T10:00:00Z'),
  readingMinutes: 2,
  ...extra,
});

export const aPage = <T>(items: T[], extra: Partial<Page<T>> = {}): Page<T> => ({
  items,
  page: 1,
  pageCount: 1,
  total: items.length,
  ...extra,
});

/** A published story as its own page shows it. */
export const anArticle = (extra: Partial<Article> = {}): Article => ({
  ...aSummary(),
  body: 'Gane won two of the three cards.',
  author: null,
  tags: [],
  sources: [],
  updatedAt: new Date('2026-12-01T10:00:00Z'),
  seoTitle: null,
  seoDescription: null,
  ...extra,
});
