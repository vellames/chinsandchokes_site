import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryNewsRepository, anArticle } from '../testing/in-memory-news-repository';
import { GetLatestPageUseCase } from './get-latest-page.use-case';
import { LIST_PAGE_SIZE } from './list-page-size';

const NOW = new Date('2026-11-22T12:00:00Z');
const minutesAgo = (m: number) => new Date(NOW.getTime() - m * 60_000);

describe('GetLatestPageUseCase', () => {
  it('paginates newest first and refuses pages past the end', async () => {
    const articles = Array.from({ length: LIST_PAGE_SIZE + 1 }, (_, i) =>
      anArticle({ publishedAt: minutesAgo(i + 1) }),
    );
    const sut = new GetLatestPageUseCase(new InMemoryNewsRepository(articles), new FixedClock(NOW));

    const first = await sut.execute({ page: 1 });
    const second = await sut.execute({ page: 2 });

    expect(first?.items[0]?.id).toBe(articles[0]?.id);
    expect(first).toMatchObject({ page: 1, pageCount: 2, total: LIST_PAGE_SIZE + 1 });
    expect(second?.items).toHaveLength(1);
    await expect(sut.execute({ page: 3 })).resolves.toBeNull();
  });

  it('keeps an empty first page', async () => {
    const sut = new GetLatestPageUseCase(new InMemoryNewsRepository(), new FixedClock(NOW));

    await expect(sut.execute({ page: 1 })).resolves.toEqual({
      items: [],
      page: 1,
      pageCount: 1,
      total: 0,
    });
  });
});
