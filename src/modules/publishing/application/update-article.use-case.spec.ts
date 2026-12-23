import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryPublishingRepository } from '../testing/in-memory-publishing-repository';
import { aDraft } from '../testing/article-inputs';
import { updateArticleSchema } from '../domain/article-input';
import { CreateArticleUseCase } from './create-article.use-case';
import { UpdateArticleUseCase } from './update-article.use-case';

const NOW = new Date('2026-12-08T12:00:00Z');

function setup() {
  const repository = new InMemoryPublishingRepository(['news', 'fight-iq'], ['staff']);
  const clock = new FixedClock(NOW);
  return {
    repository,
    create: new CreateArticleUseCase(repository, clock),
    sut: new UpdateArticleUseCase(repository, clock),
  };
}

describe('UpdateArticleUseCase', () => {
  it('updates only the fields given, including the slug', async () => {
    const { create, sut, repository } = setup();
    const created = await create.execute(aDraft({ tags: ['ufc'] }));

    const updated = await sut.execute({
      slug: 'gane-keeps-belt',
      patch: updateArticleSchema.parse({ slug: 'new-slug', status: 'published' }),
    });

    expect(updated).toMatchObject({
      id: created.id,
      slug: 'new-slug',
      title: 'Title',
      status: 'published',
      publishedAt: NOW,
    });
    expect(updated.tags.map((t) => t.slug)).toEqual(['ufc']);
    await expect(repository.findBySlug('gane-keeps-belt')).resolves.toBeNull();
  });

  it('keeps the publish date of an article that was already published', async () => {
    const { create, sut } = setup();
    const at = '2026-12-01T10:00:00Z';
    await create.execute(aDraft({ status: 'published', publishedAt: at }));

    const updated = await sut.execute({
      slug: 'gane-keeps-belt',
      patch: updateArticleSchema.parse({ title: 'Better title' }),
    });

    expect(updated.publishedAt).toEqual(new Date(at));
  });

  it('throws NOT_FOUND for an unknown slug', async () => {
    const { sut } = setup();

    await expect(
      sut.execute({ slug: 'missing', patch: updateArticleSchema.parse({ title: 'x' }) }),
    ).rejects.toMatchObject({ code: 'NOT_FOUND' });
  });

  it('reports a slug another article already uses', async () => {
    const { create, sut } = setup();
    await create.execute(aDraft());
    await create.execute(aDraft({ slug: 'other' }));

    await expect(
      sut.execute({ slug: 'other', patch: updateArticleSchema.parse({ slug: 'gane-keeps-belt' }) }),
    ).rejects.toMatchObject({ code: 'SLUG_TAKEN' });
  });
});
