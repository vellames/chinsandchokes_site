import { describe, expect, it } from 'vitest';
import { InMemoryPublishingRepository } from '../testing/in-memory-publishing-repository';
import { ListCategoriesUseCase } from './list-categories.use-case';

describe('ListCategoriesUseCase', () => {
  it('lists every category', async () => {
    const sut = new ListCategoriesUseCase(new InMemoryPublishingRepository(['news', 'fight-iq']));

    await expect(sut.execute()).resolves.toEqual([
      { slug: 'news', name: 'News', position: 0 },
      { slug: 'fight-iq', name: 'Fight Iq', position: 1 },
    ]);
  });
});
