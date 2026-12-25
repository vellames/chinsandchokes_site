import type { Metadata } from 'next';
import { DEFAULT_LOCALE, localePath, SEARCH_LOCALES } from '@/core/locale';
import { getLocale } from '@/i18n/server';
import { paths, site } from './site';

type Alternates = NonNullable<Metadata['alternates']>;

/** What a page would lose from the layout: its own `alternates` replace the whole object. */
export const FEED = { 'application/rss+xml': [{ url: paths.feed(), title: site.name }] };

/** The address of a page, and of the same page in the other languages, for its metadata. `path` has no language. */
export async function pageAlternates(path: string): Promise<Alternates> {
  const locale = await getLocale();
  const languages = Object.fromEntries([
    ...SEARCH_LOCALES.map((l) => [l, localePath(l, path)]),
    ['x-default', localePath(DEFAULT_LOCALE, path)],
  ]);
  return {
    canonical: localePath(locale, path),
    ...(SEARCH_LOCALES.includes(locale) && { languages }),
    types: FEED,
  };
}

/** The news isn't translated: only the frame around it is. Every language points at the plain address. */
export const storyAlternates = (path: string): Alternates => ({ canonical: path, types: FEED });
