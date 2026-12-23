import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryNewsRepository, anArticle } from '../testing/in-memory-news-repository';
import { GetArticleIndexUseCase } from './get-article-index.use-case';

const NOW = new Date('2026-11-22T12:00:00Z');

describe('GetArticleIndexUseCase', () => {
  it('lists only what is visible now', async () => {
    const visible = anArticle();
    const sut = new GetArticleIndexUseCase(
      new InMemoryNewsRepository([
        visible,
        anArticle({ status: 'draft' }),
        anArticle({ publishedAt: new Date(NOW.getTime() + 60_000) }),
      ]),
      new FixedClock(NOW),
    );

    await expect(sut.execute()).resolves.toEqual([
      { slug: visible.slug, updatedAt: visible.updatedAt },
    ]);
  });
});
