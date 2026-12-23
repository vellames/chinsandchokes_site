import { createArticleSchema } from '../domain/article-input';

/** A valid body for POST /api/v1/articles, parsed the way the route parses it. */
export const aDraft = (extra: Record<string, unknown> = {}) =>
  createArticleSchema.parse({
    slug: 'gane-keeps-belt',
    title: 'Title',
    dek: 'Dek',
    body: 'Body',
    category: 'news',
    ...extra,
  });
