import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryNewsRepository, anArticle } from '../testing/in-memory-news-repository';
import { FEED_SIZE, GetFeedUseCase } from './get-feed.use-case';

const NOW = new Date('2026-11-22T12:00:00Z');
const minutesAgo = (m: number) => new Date(NOW.getTime() - m * 60_000);

describe('GetFeedUseCase', () => {
  it('returns the newest visible stories, up to the size of the feed', async () => {
    const articles = Array.from({ length: FEED_SIZE + 1 }, (_, i) =>
      anArticle({ publishedAt: minutesAgo(i + 1) }),
    );
    const sut = new GetFeedUseCase(
      new InMemoryNewsRepository([...articles, anArticle({ status: 'draft' })]),
      new FixedClock(NOW),
    );

    const feed = await sut.execute();

    expect(feed).toHaveLength(FEED_SIZE);
    expect(feed[0]?.id).toBe(articles[0]?.id);
  });
});
