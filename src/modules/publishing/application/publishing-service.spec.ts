import { describe, expect, it } from 'vitest';
import { createArticleSchema, listQuerySchema, updateArticleSchema } from '../domain/article-input';
import { PublishingError } from '../domain/managed-article';
import { InMemoryPublishingRepository } from '../testing/in-memory-publishing-repository';
import { createPublishingService } from './publishing-service';

const NOW = new Date('2026-12-08T12:00:00Z');

function setup() {
  const repository = new InMemoryPublishingRepository(['news', 'fight-iq'], ['staff']);
  return { repository, service: createPublishingService({ repository, clock: () => NOW }) };
}

const draft = (extra: Record<string, unknown> = {}) =>
  createArticleSchema.parse({
    slug: 'gane-keeps-belt',
    title: 'Title',
    dek: 'Dek',
    body: 'Body',
    category: 'news',
    ...extra,
  });

describe('input validation', () => {
  it('rejects bad slugs, unknown fields and empty patches', () => {
    expect(createArticleSchema.safeParse({ ...draft(), slug: 'Bad Slug' }).success).toBe(false);
    expect(createArticleSchema.safeParse({ ...draft(), surprise: 1 }).success).toBe(false);
    expect(updateArticleSchema.safeParse({}).success).toBe(false);
  });

  it('applies defaults', () => {
    expect(draft()).toMatchObject({
      status: 'draft',
      featured: false,
      tags: [],
      sources: [],
      videoOrientation: 'landscape',
    });
    expect(listQuerySchema.parse({})).toEqual({ limit: 20, offset: 0 });
  });
});

describe('publishing service', () => {
  it('creates a draft and reads it back', async () => {
    const { service } = setup();
    const created = await service.create(
      draft({ tags: ['ufc-334', { slug: 'judging', name: 'Judging' }] }),
    );
    expect(created.status).toBe('draft');
    expect(created.publishedAt).toBeNull();
    expect(created.tags).toEqual([
      { slug: 'ufc-334', name: 'Ufc 334' },
      { slug: 'judging', name: 'Judging' },
    ]);
    await expect(service.get('gane-keeps-belt')).resolves.toMatchObject({ id: created.id });
  });

  it('dates a published article without publishedAt to now', async () => {
    const { service } = setup();
    expect((await service.create(draft({ status: 'published' }))).publishedAt).toEqual(NOW);
  });

  it('keeps an explicit (scheduled) publish date', async () => {
    const { service } = setup();
    const at = '2026-12-09T23:00:00Z';
    expect(
      (await service.create(draft({ status: 'published', publishedAt: at }))).publishedAt,
    ).toEqual(new Date(at));
  });

  it('updates only the fields given, including the slug', async () => {
    const { service } = setup();
    await service.create(draft({ tags: ['ufc'] }));
    const updated = await service.update(
      'gane-keeps-belt',
      updateArticleSchema.parse({ slug: 'new-slug', status: 'published' }),
    );
    expect(updated).toMatchObject({
      slug: 'new-slug',
      title: 'Title',
      status: 'published',
      publishedAt: NOW,
    });
    expect(updated.tags.map((t) => t.slug)).toEqual(['ufc']);
    await expect(service.get('gane-keeps-belt')).rejects.toMatchObject({ code: 'NOT_FOUND' });
  });

  it('reports conflicts and unknown references', async () => {
    const { service } = setup();
    await service.create(draft());
    await expect(service.create(draft())).rejects.toMatchObject({ code: 'SLUG_TAKEN' });
    await expect(service.create(draft({ slug: 'x', category: 'nope' }))).rejects.toMatchObject({
      code: 'UNKNOWN_CATEGORY',
    });
    await expect(service.create(draft({ slug: 'y', author: 'ghost' }))).rejects.toBeInstanceOf(
      PublishingError,
    );
  });

  it('deletes, then 404s', async () => {
    const { service } = setup();
    await service.create(draft());
    await service.remove('gane-keeps-belt');
    await expect(service.remove('gane-keeps-belt')).rejects.toMatchObject({ code: 'NOT_FOUND' });
  });

  it('lists with filters and paging', async () => {
    const { service } = setup();
    await service.create(draft({ slug: 'a', category: 'fight-iq' }));
    await service.create(draft({ slug: 'b', status: 'published' }));
    await service.create(draft({ slug: 'c', status: 'published' }));
    const page = await service.list(listQuerySchema.parse({ status: 'published', limit: '1' }));
    expect(page).toMatchObject({ total: 2, limit: 1, offset: 0 });
    expect(page.items).toHaveLength(1);
    expect(
      (await service.list(listQuerySchema.parse({ category: 'fight-iq' }))).items.map(
        (a) => a.slug,
      ),
    ).toEqual(['a']);
  });
});
