import { describe, expect, it } from 'vitest';
import { InMemoryNewsRepository } from '../testing/in-memory-news-repository';
import { GetNavigationUseCase } from './get-navigation.use-case';

describe('GetNavigationUseCase', () => {
  it('lists the categories with a position, in that order', async () => {
    const sut = new GetNavigationUseCase(
      new InMemoryNewsRepository(
        [],
        [
          { slug: 'bjj', name: 'BJJ', description: null, position: 2 },
          { slug: 'hidden', name: 'Hidden', description: null, position: null },
          { slug: 'news', name: 'News', description: null, position: 1 },
        ],
      ),
    );

    await expect(sut.execute()).resolves.toEqual([
      { slug: 'news', name: 'News' },
      { slug: 'bjj', name: 'BJJ' },
    ]);
  });
});
