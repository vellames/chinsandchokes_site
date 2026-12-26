import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { connection } from 'next/server';
import { searchPages } from '@/lib/search-pages';
import sitemap, { generateSitemaps } from './sitemap';

vi.mock('next/server', () => ({ connection: vi.fn() }));
vi.mock('@/lib/search-pages', () => ({ searchPages: vi.fn() }));

const SITE = 'https://www.chinsandchokes.com';
const UPDATED = new Date('2026-12-02T08:00:00Z');
const of = (id: string) => sitemap({ id: Promise.resolve(id) });

describe('/sitemaps/sitemap/<language>.xml', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', SITE);
    vi.mocked(searchPages).mockResolvedValue([
      { path: '/', changeFrequency: 'hourly', priority: 1 },
      { path: '/fighters/ana-alves', lastModified: UPDATED, priority: 0.6 },
      { path: '/news/gane-keeps-belt', lastModified: UPDATED, priority: 0.7, onlyEnglish: true },
    ]);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it('has one file for each language search engines may list', () => {
    expect(generateSitemaps().map(({ id }) => id)).toEqual([
      'en',
      'pt',
      'es',
      'it',
      'ru',
      'fr',
      'ja',
      'zh',
    ]);
  });

  it('lists every page at its English address', async () => {
    expect(await of('en')).toEqual([
      { url: `${SITE}/`, changeFrequency: 'hourly', priority: 1 },
      { url: `${SITE}/fighters/ana-alves`, lastModified: UPDATED, priority: 0.6 },
      { url: `${SITE}/news/gane-keeps-belt`, lastModified: UPDATED, priority: 0.7 },
    ]);
  });

  it('lists the translated pages at their own address, and no story', async () => {
    expect((await of('pt')).map((e) => e.url)).toEqual([
      `${SITE}/pt`,
      `${SITE}/pt/fighters/ana-alves`,
    ]);
  });

  it('is empty for a language it does not have', async () => {
    expect(await of('de')).toEqual([]);
    expect(await of('xx')).toEqual([]);
  });

  it('is built per request, so it never keeps the list of the last deploy', async () => {
    await of('en');

    expect(connection).toHaveBeenCalledOnce();
  });
});
