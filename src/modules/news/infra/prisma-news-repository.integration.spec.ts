import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { PrismaClient } from '@/generated/prisma/client';
// The articles are written by the publishing adapter, the way they reach the database for real.
import { SEED_NOW, seedArticles } from '@/modules/publishing/testing/seed-articles';
import { createTestPrisma, resetDatabase } from '@/testing/integration-database';
import { PrismaNewsRepository } from './prisma-news-repository';

/**
 * See publishing/testing/seed-articles.ts: out at SEED_NOW, newest first, are jones-retires
 * (featured), guillotine-explained and gane-keeps-belt; next-week is scheduled, unfinished a draft.
 */
describe('PrismaNewsRepository (integration)', () => {
  let prisma: PrismaClient;
  let sut: PrismaNewsRepository;
  const page = (extra: { limit?: number; offset?: number; excludeIds?: string[] } = {}) => ({
    now: SEED_NOW,
    limit: 10,
    offset: 0,
    ...extra,
  });
  const slugs = (items: readonly { slug: string }[]) => items.map((a) => a.slug);

  beforeAll(async () => {
    prisma = createTestPrisma();
    await resetDatabase(prisma);
    await seedArticles(prisma);
    sut = new PrismaNewsRepository(prisma);
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('lists only what is out at that moment, newest first', async () => {
    const latest = await sut.listLatest(page());

    expect(latest.total).toBe(3);
    expect(slugs(latest.items)).toEqual([
      'jones-retires',
      'guillotine-explained',
      'gane-keeps-belt',
    ]);
  });

  it('shows a scheduled article once its time comes', async () => {
    const later = await sut.listLatest({ ...page(), now: new Date('2026-12-20T10:00:00Z') });

    expect(slugs(later.items)[0]).toBe('next-week');
    await expect(sut.findArticle('next-week', SEED_NOW)).resolves.toBeNull();
    await expect(sut.findArticle('unfinished', new Date('2030-01-01'))).resolves.toBeNull();
  });

  it('pages and leaves out the ids asked for, counting what is left', async () => {
    const lead = await sut.findFeatured(SEED_NOW);
    const rest = await sut.listLatest(page({ limit: 1, offset: 1, excludeIds: [lead?.id ?? ''] }));

    expect(lead?.slug).toBe('jones-retires');
    expect(rest.total).toBe(2);
    expect(slugs(rest.items)).toEqual(['gane-keeps-belt']);
  });

  it('finds no featured article before the featured one is out', async () => {
    await expect(sut.findFeatured(new Date('2026-12-04T00:00:00Z'))).resolves.toBeNull();
  });

  it('lists by category and by tag', async () => {
    const category = await sut.listByCategory('fight-iq', page());
    const tag = await sut.listByTag('ufc', page());

    expect(slugs(category.items)).toEqual(['guillotine-explained']);
    expect(tag.total).toBe(2);
    expect(slugs(tag.items)).toEqual(['guillotine-explained', 'gane-keeps-belt']);
  });

  it('reads an article with its cover, author, tags by name and sources', async () => {
    const article = await sut.findArticle('gane-keeps-belt', SEED_NOW);

    expect(article).toMatchObject({
      title: 'Gane keeps the belt',
      category: { slug: 'news', name: 'News' },
      authorName: 'Chins & Chokes Staff',
      author: { slug: 'staff', name: 'Chins & Chokes Staff', bio: 'Breakdowns.' },
      cover: { url: 'https://example.com/gane.jpg', alt: 'Gane with the belt', credit: 'Photo: X' },
      video: null,
      publishedAt: new Date('2026-12-01T10:00:00Z'),
      readingMinutes: 1,
      tags: [
        { slug: 'judging', name: 'Judging' },
        { slug: 'ufc', name: 'Ufc' },
      ],
      sources: [{ label: 'UFC Stats', url: 'https://ufcstats.com' }, { label: 'Broadcast' }],
      seoTitle: 'Gane wins',
    });
  });

  it('reads the video of an article that has one', async () => {
    const article = await sut.findArticle('guillotine-explained', SEED_NOW);

    expect(article?.cover).toBeNull();
    expect(article?.video).toEqual({ youtubeId: 'dQw4w9WgXcQ', orientation: 'portrait' });
  });

  it('relates the same category first and fills with the others', async () => {
    const article = await sut.findArticle('gane-keeps-belt', SEED_NOW);
    if (!article) throw new Error('seed missing');

    const related = await sut.listRelated(article, SEED_NOW, 3);
    const one = await sut.listRelated(article, SEED_NOW, 1);

    expect(slugs(related)).toEqual(['jones-retires', 'guillotine-explained']);
    expect(slugs(one)).toEqual(['jones-retires']);
  });

  it('finds the articles that mention every word, in the title or the body', async () => {
    await expect(sut.listMentioning(['jones'], SEED_NOW, 10).then(slugs)).resolves.toEqual([
      'jones-retires',
      'guillotine-explained',
    ]);
    await expect(
      sut.listMentioning(['CHAMPION', 'Jones'], SEED_NOW, 10).then(slugs),
    ).resolves.toEqual(['jones-retires']);
    await expect(sut.listMentioning(['jones'], SEED_NOW, 1).then(slugs)).resolves.toEqual([
      'jones-retires',
    ]);
  });

  it('lists the navigation in position order, without the categories outside it', async () => {
    await expect(sut.listNavigationCategories()).resolves.toEqual([
      { slug: 'news', name: 'News' },
      { slug: 'fight-iq', name: 'Fight IQ' },
    ]);
  });

  it('finds a category and a tag by slug', async () => {
    await expect(sut.findCategory('news')).resolves.toEqual({
      slug: 'news',
      name: 'News',
      description: 'Results and decisions.',
    });
    await expect(sut.findCategory('nope')).resolves.toBeNull();
    await expect(sut.findTag('judging')).resolves.toEqual({ slug: 'judging', name: 'Judging' });
    await expect(sut.findTag('nope')).resolves.toBeNull();
  });

  it('lists the visible articles for the sitemap', async () => {
    const index = await sut.listArticleIndex(SEED_NOW);

    expect(slugs(index)).toEqual(['jones-retires', 'guillotine-explained', 'gane-keeps-belt']);
    expect(index[0]?.updatedAt).toBeInstanceOf(Date);
  });
});
