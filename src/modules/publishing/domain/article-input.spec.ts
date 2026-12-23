import { describe, expect, it } from 'vitest';
import { aDraft } from '../testing/article-inputs';
import {
  createArticleSchema,
  listQuerySchema,
  nameFromSlug,
  updateArticleSchema,
} from './article-input';

describe('input validation', () => {
  it('rejects bad slugs, unknown fields and empty patches', () => {
    expect(createArticleSchema.safeParse({ ...aDraft(), slug: 'Bad Slug' }).success).toBe(false);
    expect(createArticleSchema.safeParse({ ...aDraft(), surprise: 1 }).success).toBe(false);
    expect(updateArticleSchema.safeParse({}).success).toBe(false);
  });

  it('applies defaults', () => {
    expect(aDraft()).toMatchObject({
      status: 'draft',
      featured: false,
      tags: [],
      sources: [],
      videoOrientation: 'landscape',
    });
    expect(listQuerySchema.parse({})).toEqual({ limit: 20, offset: 0 });
  });

  it('names a tag after its slug', () => {
    expect(nameFromSlug('ufc-334')).toBe('Ufc 334');
  });
});
