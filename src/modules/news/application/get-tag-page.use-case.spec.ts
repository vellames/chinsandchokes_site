import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryNewsRepository, anArticle } from '../testing/in-memory-news-repository';
import { GetTagPageUseCase } from './get-tag-page.use-case';

const NOW = new Date('2026-11-22T12:00:00Z');
const minutesAgo = (m: number) => new Date(NOW.getTime() - m * 60_000);

const judging = { slug: 'judging', name: 'Judging' };

describe('GetTagPageUseCase', () => {
  it('lists the stories with the tag', async () => {
    const tagged = anArticle({ tags: [judging], publishedAt: minutesAgo(5) });
    const sut = new GetTagPageUseCase(
      new InMemoryNewsRepository([tagged, anArticle({ publishedAt: minutesAgo(1) })]),
      new FixedClock(NOW),
    );

    const result = await sut.execute({ slug: 'judging', page: 1 });

    expect(result?.tag).toEqual(judging);
    expect(result?.articles.items.map((a) => a.id)).toEqual([tagged.id]);
  });

  it('returns null for an unknown tag, a malformed slug and a page past the end', async () => {
    const sut = new GetTagPageUseCase(
      new InMemoryNewsRepository([anArticle({ tags: [judging] })]),
      new FixedClock(NOW),
    );

    await expect(sut.execute({ slug: 'missing', page: 1 })).resolves.toBeNull();
    await expect(sut.execute({ slug: 'Not A Slug', page: 1 })).resolves.toBeNull();
    await expect(sut.execute({ slug: 'judging', page: 2 })).resolves.toBeNull();
  });
});
