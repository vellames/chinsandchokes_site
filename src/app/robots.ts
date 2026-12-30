import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

/**
 * Searches and filters: endless addresses, built again on every request, with nothing that isn't on a page of the
 * sitemap. The lists of stories stay open: their older pages are the way to old stories.
 */
const SEARCHES = [
  '/fights?',
  '/fighters?',
  '/fighters/*/similar?',
  '/compare?',
  '/compare/path?',
  '/closest-fights?',
  '/rankings/time-machine?',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Each one in English, and with a language in front.
      disallow: ['/api/', ...SEARCHES.flatMap((search) => [search, `/*${search}`])],
    },
    sitemap: new URL('/sitemap.xml', siteUrl()).toString(),
  };
}
