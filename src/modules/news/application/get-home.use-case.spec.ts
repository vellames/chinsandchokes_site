import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryNewsRepository, anArticle } from '../testing/in-memory-news-repository';
import { GetHomeUseCase, HOME_LATEST_COUNT } from './get-home.use-case';

const NOW = new Date('2026-11-22T12:00:00Z');
const minutesAgo = (m: number) => new Date(NOW.getTime() - m * 60_000);

const makeSut = (...args: ConstructorParameters<typeof InMemoryNewsRepository>) =>
  new GetHomeUseCase(new InMemoryNewsRepository(...args), new FixedClock(NOW));

describe('GetHomeUseCase', () => {
  it('is empty when nothing is published', async () => {
    const sut = makeSut();

    await expect(sut.execute()).resolves.toEqual({ lead: null, latest: [], hasMore: false });
  });

  it('leads with the newest article when none is featured', async () => {
    const older = anArticle({ publishedAt: minutesAgo(20) });
    const newer = anArticle({ publishedAt: minutesAgo(10) });
    const sut = makeSut([older, newer]);

    const home = await sut.execute();

    expect(home.lead?.id).toBe(newer.id);
    expect(home.latest.map((a) => a.id)).toEqual([older.id]);
  });

  it('leads with the newest featured article and does not repeat it', async () => {
    const featured = anArticle({ featured: true, publishedAt: minutesAgo(60) });
    const newest = anArticle({ publishedAt: minutesAgo(1) });
    const sut = makeSut([featured, newest]);

    const home = await sut.execute();

    expect(home.lead?.id).toBe(featured.id);
    expect(home.latest.map((a) => a.id)).toEqual([newest.id]);
  });

  it('hides drafts, archived and scheduled articles', async () => {
    const visible = anArticle({ publishedAt: minutesAgo(5) });
    const sut = makeSut([
      visible,
      anArticle({ status: 'draft' }),
      anArticle({ status: 'archived' }),
      anArticle({ publishedAt: new Date(NOW.getTime() + 60_000) }),
    ]);

    const home = await sut.execute();

    expect(home.lead?.id).toBe(visible.id);
    expect(home.latest).toEqual([]);
  });

  it('says when there is more than the home page shows', async () => {
    const articles = Array.from({ length: HOME_LATEST_COUNT + 2 }, (_, i) =>
      anArticle({ publishedAt: minutesAgo(i + 1) }),
    );

    const home = await makeSut(articles).execute();
    const exact = await makeSut(articles.slice(0, HOME_LATEST_COUNT + 1)).execute();

    expect(home.latest).toHaveLength(HOME_LATEST_COUNT);
    expect(home.hasMore).toBe(true);
    expect(exact.hasMore).toBe(false);
  });
});
