import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryPublishingRepository } from '../testing/in-memory-publishing-repository';
import { aDraft } from '../testing/article-inputs';
import { PublishingError } from '../domain/managed-article';
import { CreateArticleUseCase } from './create-article.use-case';

const NOW = new Date('2026-12-08T12:00:00Z');
const makeSut = () =>
  new CreateArticleUseCase(
    new InMemoryPublishingRepository(['news', 'fight-iq'], ['staff']),
    new FixedClock(NOW),
  );

describe('CreateArticleUseCase', () => {
  it('creates a draft with its tags', async () => {
    const sut = makeSut();

    const created = await sut.execute(
      aDraft({ tags: ['ufc-334', { slug: 'judging', name: 'Judging' }] }),
    );

    expect(created.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(created.status).toBe('draft');
    expect(created.publishedAt).toBeNull();
    expect(created.tags).toEqual([
      { slug: 'ufc-334', name: 'Ufc 334' },
      { slug: 'judging', name: 'Judging' },
    ]);
  });

  it('dates a published article without publishedAt to now', async () => {
    const sut = makeSut();

    const created = await sut.execute(aDraft({ status: 'published' }));

    expect(created.publishedAt).toEqual(NOW);
  });

  it('keeps an explicit (scheduled) publish date', async () => {
    const sut = makeSut();
    const at = '2026-12-09T23:00:00Z';

    const created = await sut.execute(aDraft({ status: 'published', publishedAt: at }));

    expect(created.publishedAt).toEqual(new Date(at));
  });

  it('reports conflicts and unknown references', async () => {
    const sut = makeSut();
    await sut.execute(aDraft());

    await expect(sut.execute(aDraft())).rejects.toMatchObject({ code: 'SLUG_TAKEN' });
    await expect(sut.execute(aDraft({ slug: 'x', category: 'nope' }))).rejects.toMatchObject({
      code: 'UNKNOWN_CATEGORY',
    });
    await expect(sut.execute(aDraft({ slug: 'y', author: 'ghost' }))).rejects.toBeInstanceOf(
      PublishingError,
    );
  });
});
