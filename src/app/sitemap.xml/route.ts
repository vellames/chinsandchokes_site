import { SEARCH_LOCALES } from '@/core/locale';
import { siteUrl } from '@/lib/site';

/** The list of the sitemaps, one per language (`app/sitemaps`): the address search engines already know. */
export function GET() {
  const entries = SEARCH_LOCALES.map(
    (id) => `<sitemap><loc>${new URL(`/sitemaps/sitemap/${id}.xml`, siteUrl())}</loc></sitemap>`,
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</sitemapindex>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
