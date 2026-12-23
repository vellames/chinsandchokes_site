import type { getArticle } from '..';

/** An article as the publishing API answers it. */
type Presented = Awaited<ReturnType<typeof getArticle>>;

export const aPresentedArticle = (extra: Partial<Presented> = {}): Presented => ({
  id: '11111111-1111-4111-8111-111111111111',
  slug: 'gane-keeps-belt',
  title: 'Title',
  dek: 'Dek',
  body: 'Body',
  status: 'draft',
  publishedAt: null,
  featured: false,
  category: 'news',
  author: null,
  tags: [],
  cover: null,
  youtubeVideoId: null,
  videoOrientation: 'landscape',
  sources: [],
  seoTitle: null,
  seoDescription: null,
  createdAt: new Date('2026-12-01T10:00:00Z'),
  updatedAt: new Date('2026-12-01T10:00:00Z'),
  path: '/news/gane-keeps-belt',
  ...extra,
});
