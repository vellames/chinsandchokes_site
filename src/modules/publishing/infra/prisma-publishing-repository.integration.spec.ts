import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import type { PrismaClient } from '@/generated/prisma/client';
import { createTestPrisma, resetDatabase } from '@/testing/integration-database';
import { Article } from '../domain/article';
import { listQuerySchema } from '../domain/article-input';
import { aDraft } from '../testing/article-inputs';
import { SEED_NOW, seedArticles, seedSections } from '../testing/seed-articles';
import { PrismaPublishingRepository } from './prisma-publishing-repository';

describe('PrismaPublishingRepository (integration)', () => {
  let prisma: PrismaClient;
  let sut: PrismaPublishingRepository;
  const create = (extra: Record<string, unknown> = {}) =>
    sut.create(Article.create(aDraft(extra), SEED_NOW));

  beforeAll(() => {
    prisma = createTestPrisma();
    sut = new PrismaPublishingRepository(prisma);
  });

  beforeEach(async () => {
    await resetDatabase(prisma);
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('writing', () => {
    beforeEach(async () => {
      await seedSections(prisma);
    });

    it('stores an article under the id the domain gave it, and reads it back whole', async () => {
      const article = Article.create(
        aDraft({
          author: 'staff',
          tags: ['ufc-334', { slug: 'judging', name: 'Judging' }],
          cover: { url: 'https://example.com/a.jpg', alt: 'Alt', credit: null },
          sources: [{ label: 'UFC Stats', url: 'https://ufcstats.com' }, { label: 'Broadcast' }],
          youtubeVideoId: 'dQw4w9WgXcQ',
          videoOrientation: 'portrait',
          seoTitle: 'SEO',
        }),
        SEED_NOW,
      );

      const created = await sut.create(article);

      expect(created).toMatchObject({
        id: article.id,
        slug: 'gane-keeps-belt',
        status: 'draft',
        publishedAt: null,
        category: 'news',
        author: 'staff',
        tags: [
          { slug: 'judging', name: 'Judging' },
          { slug: 'ufc-334', name: 'Ufc 334' },
        ],
        cover: { url: 'https://example.com/a.jpg', alt: 'Alt', credit: null },
        sources: [{ label: 'UFC Stats', url: 'https://ufcstats.com' }, { label: 'Broadcast' }],
        youtubeVideoId: 'dQw4w9WgXcQ',
        videoOrientation: 'portrait',
        seoTitle: 'SEO',
        seoDescription: null,
      });
      await expect(sut.findBySlug('gane-keeps-belt')).resolves.toEqual(created);
    });

    it('reuses a tag that exists, and renames it only when a name is given', async () => {
      await create({ slug: 'a', tags: [{ slug: 'ufc', name: 'UFC' }] });

      const bare = await create({ slug: 'b', tags: ['ufc'] });
      const named = await create({ slug: 'c', tags: [{ slug: 'ufc', name: 'The UFC' }, 'ufc'] });

      expect(bare.tags).toEqual([{ slug: 'ufc', name: 'UFC' }]);
      expect(named.tags).toEqual([{ slug: 'ufc', name: 'The UFC' }]);
      await expect(prisma.tag.count()).resolves.toBe(1);
    });

    it('reports a slug already in use, an unknown category and an unknown author', async () => {
      await create();

      await expect(create()).rejects.toMatchObject({ code: 'SLUG_TAKEN' });
      await expect(create({ slug: 'x', category: 'nope' })).rejects.toMatchObject({
        code: 'UNKNOWN_CATEGORY',
      });
      await expect(create({ slug: 'y', author: 'ghost' })).rejects.toMatchObject({
        code: 'UNKNOWN_AUTHOR',
      });
      // A failed write leaves nothing behind.
      await expect(prisma.article.count()).resolves.toBe(1);
    });

    it('refuses a published article with no date (the database checks it too)', async () => {
      const broken = Article.restore(crypto.randomUUID(), {
        ...Article.create(aDraft(), SEED_NOW).toData(),
        status: 'published',
        publishedAt: null,
      });

      await expect(sut.create(broken)).rejects.toThrow();
    });

    it('replaces every value on update: tags, author and slug included', async () => {
      const created = await create({ author: 'staff', tags: ['ufc', 'judging'] });
      const article = Article.restore(created.id, {
        ...Article.create(aDraft(), SEED_NOW).toData(),
        slug: 'new-slug',
        title: 'New title',
        status: 'published',
        publishedAt: SEED_NOW,
        category: 'fight-iq',
        author: null,
        tags: [{ slug: 'bjj', name: null }],
      });

      const updated = await sut.update(article);

      expect(updated).toMatchObject({
        id: created.id,
        slug: 'new-slug',
        title: 'New title',
        status: 'published',
        publishedAt: SEED_NOW,
        category: 'fight-iq',
        author: null,
        tags: [{ slug: 'bjj', name: 'Bjj' }],
      });
      expect(updated.createdAt).toEqual(created.createdAt);
      await expect(sut.findBySlug('gane-keeps-belt')).resolves.toBeNull();
    });

    it('reports a slug taken by another article on update', async () => {
      await create();
      const other = await create({ slug: 'other' });
      const clash = Article.restore(other.id, {
        ...Article.create(aDraft(), SEED_NOW).toData(),
        slug: 'gane-keeps-belt',
      });

      await expect(sut.update(clash)).rejects.toMatchObject({ code: 'SLUG_TAKEN' });
    });

    it('deletes an article with its tag links, and says when there was none', async () => {
      await create({ tags: ['ufc'] });

      await expect(sut.delete('gane-keeps-belt')).resolves.toBe(true);
      await expect(sut.delete('gane-keeps-belt')).resolves.toBe(false);
      await expect(prisma.articleTag.count()).resolves.toBe(0);
      await expect(prisma.tag.count()).resolves.toBe(1);
    });
  });

  describe('reading', () => {
    beforeEach(async () => {
      await seedArticles(prisma);
    });
    const slugs = async (query: Record<string, string>) => {
      const page = await sut.list(listQuerySchema.parse(query));
      return { total: page.total, slugs: page.items.map((a) => a.slug) };
    };

    it('lists every status: undated drafts first, then the newest publish date', async () => {
      await expect(slugs({})).resolves.toEqual({
        total: 5,
        slugs: [
          'unfinished',
          'next-week',
          'jones-retires',
          'guillotine-explained',
          'gane-keeps-belt',
        ],
      });
    });

    it('filters by status, category, tag and text', async () => {
      await expect(slugs({ status: 'draft' })).resolves.toEqual({
        total: 1,
        slugs: ['unfinished'],
      });
      await expect(slugs({ category: 'fight-iq' })).resolves.toEqual({
        total: 1,
        slugs: ['guillotine-explained'],
      });
      await expect(slugs({ tag: 'ufc' })).resolves.toEqual({
        total: 2,
        slugs: ['guillotine-explained', 'gane-keeps-belt'],
      });
      await expect(slugs({ q: 'JONES' })).resolves.toEqual({ total: 1, slugs: ['jones-retires'] });
      await expect(slugs({ q: 'belt' })).resolves.toEqual({ total: 1, slugs: ['gane-keeps-belt'] });
    });

    it('pages with limit and offset, keeping the total', async () => {
      await expect(slugs({ status: 'published', limit: '2', offset: '1' })).resolves.toEqual({
        total: 4,
        slugs: ['jones-retires', 'guillotine-explained'],
      });
    });

    it('lists the categories in navigation order, the ones outside it last', async () => {
      await expect(sut.listCategories()).resolves.toEqual([
        { slug: 'news', name: 'News', position: 0 },
        { slug: 'fight-iq', name: 'Fight IQ', position: 1 },
        { slug: 'rules', name: 'Rules', position: null },
      ]);
    });
  });
});
