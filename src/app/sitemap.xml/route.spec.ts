import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { GET } from './route';

beforeEach(() => {
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://www.chinsandchokes.com');
});

afterEach(() => {
  vi.unstubAllEnvs();
});

it('points search engines at the sitemap of each language', async () => {
  const response = GET();

  expect(response.headers.get('content-type')).toBe('application/xml; charset=utf-8');
  const xml = await response.text();
  expect(xml).toMatch(/^<\?xml version="1\.0" encoding="UTF-8"\?>\n<sitemapindex /);
  expect([...xml.matchAll(/<loc>(.+?)<\/loc>/g)].map(([, url]) => url)).toEqual([
    'https://www.chinsandchokes.com/sitemaps/sitemap/en.xml',
    'https://www.chinsandchokes.com/sitemaps/sitemap/pt.xml',
    'https://www.chinsandchokes.com/sitemaps/sitemap/es.xml',
    'https://www.chinsandchokes.com/sitemaps/sitemap/it.xml',
    'https://www.chinsandchokes.com/sitemaps/sitemap/ru.xml',
    'https://www.chinsandchokes.com/sitemaps/sitemap/fr.xml',
    'https://www.chinsandchokes.com/sitemaps/sitemap/ja.xml',
    'https://www.chinsandchokes.com/sitemaps/sitemap/zh.xml',
  ]);
});
