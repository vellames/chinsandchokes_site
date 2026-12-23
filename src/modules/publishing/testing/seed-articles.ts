import type { PrismaClient } from '@/generated/prisma/client';
import { Article } from '../domain/article';
import { PrismaPublishingRepository } from '../infra/prisma-publishing-repository';
import { aDraft } from './article-inputs';

export const SEED_NOW = new Date('2026-12-08T12:00:00Z');

/** Sections and one author, the rows an article refers to. Rules has no place in the navigation. */
export async function seedSections(prisma: PrismaClient) {
  await prisma.category.createMany({
    data: [
      { slug: 'news', name: 'News', description: 'Results and decisions.', position: 0 },
      { slug: 'fight-iq', name: 'Fight IQ', position: 1 },
      { slug: 'rules', name: 'Rules' },
    ],
  });
  await prisma.author.create({
    data: { slug: 'staff', name: 'Chins & Chokes Staff', bio: 'Breakdowns.' },
  });
}

const published = (slug: string, day: string, extra: Record<string, unknown> = {}) =>
  aDraft({ slug, status: 'published', publishedAt: `2026-12-${day}T10:00:00Z`, ...extra });

/**
 * Five articles for the integration specs, written through the publishing adapter:
 * three already out (newest first: jones-retires, guillotine-explained, gane-keeps-belt), one
 * scheduled for after SEED_NOW and one draft.
 */
export const ARTICLES = [
  published('gane-keeps-belt', '01', {
    title: 'Gane keeps the belt',
    body: 'Ciryl Gane won a split decision.',
    author: 'staff',
    tags: ['ufc', { slug: 'judging', name: 'Judging' }],
    cover: { url: 'https://example.com/gane.jpg', alt: 'Gane with the belt', credit: 'Photo: X' },
    sources: [{ label: 'UFC Stats', url: 'https://ufcstats.com' }, { label: 'Broadcast' }],
    seoTitle: 'Gane wins',
  }),
  published('guillotine-explained', '03', {
    title: 'The guillotine, explained',
    body: 'A front choke. Jones used it once.',
    category: 'fight-iq',
    tags: ['ufc'],
    youtubeVideoId: 'dQw4w9WgXcQ',
    videoOrientation: 'portrait',
  }),
  published('jones-retires', '05', {
    title: 'Jon Jones retires',
    body: 'The champion is done.',
    featured: true,
  }),
  published('next-week', '20', { title: 'Scheduled story' }),
  aDraft({ slug: 'unfinished', title: 'A draft' }),
];

export async function seedArticles(prisma: PrismaClient) {
  await seedSections(prisma);
  const repository = new PrismaPublishingRepository(prisma);
  for (const input of ARTICLES) await repository.create(Article.create(input, SEED_NOW));
}
