import type { MetadataRoute } from 'next';
import { connection } from 'next/server';
import { DEFAULT_LOCALE, SEARCH_LOCALES } from '@/core/locale';
import { searchPages } from '@/lib/search-pages';
import { pageUrl } from '@/lib/site';

/** One file per language, at `/sitemaps/sitemap/<language>.xml`: all together they pass Google's size for one. */
export function generateSitemaps() {
  return SEARCH_LOCALES.map((id) => ({ id: id as string }));
}

/** Built per request from cached lists. Prerendered, it would keep the list from the last deploy. */
export default async function sitemap({
  id,
}: {
  id: Promise<string>;
}): Promise<MetadataRoute.Sitemap> {
  await connection();
  const asked = await id;
  const locale = SEARCH_LOCALES.find((l) => l === asked);
  if (!locale) return [];
  return (await searchPages())
    .filter(({ onlyEnglish }) => locale === DEFAULT_LOCALE || !onlyEnglish)
    .map(({ path, onlyEnglish: _, ...page }) => ({ url: pageUrl(locale, path), ...page }));
}
