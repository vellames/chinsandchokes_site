import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryNewsRepository, anArticle } from '../testing/in-memory-news-repository';
import { GetCategoryPageUseCase } from './get-category-page.use-case';
import { LIST_PAGE_SIZE } from './list-page-size';

const NOW = new Date('2026-11-22T12:00:00Z');
const minutesAgo = (m: number) => new Date(NOW.getTime() - m * 60_000);

const categories = [{ slug: 'news', name: 'News', description: null, position: 0 }];
const makeSut = (articles: ReturnType<typeof anArticle>[] = []) =>
  new GetCategoryPageUseCase(new InMemoryNewsRepository(articles, categories), new FixedClock(NOW));

describe('GetCategoryPageUseCase', () => {
  it('returns null for an unknown or malformed slug', async () => {
    const sut = makeSut();

    await expect(sut.execute({ slug: 'missing', page: 1 })).resolves.toBeNull();
    await expect(sut.execute({ slug: '../etc', page: 1 })).resolves.toBeNull();
  });

  it('returns an empty first page for a category with no articles', async () => {
    const sut = makeSut();

    const result = await sut.execute({ slug: 'news', page: 1 });

    expect(result?.category.name).toBe('News');
    expect(result?.articles).toEqual({ items: [], page: 1, pageCount: 1, total: 0 });
  });

  it('paginates and refuses pages past the end', async () => {
    const sut = makeSut(
      Array.from({ length: LIST_PAGE_SIZE + 1 }, (_, i) =>
        anArticle({ publishedAt: minutesAgo(i + 1) }),
      ),
    );

    const second = await sut.execute({ slug: 'news', page: 2 });

    expect(second?.articles.items).toHaveLength(1);
    expect(second?.articles.pageCount).toBe(2);
    await expect(sut.execute({ slug: 'news', page: 3 })).resolves.toBeNull();
  });
});
