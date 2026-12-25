import { intlTag, type Locale } from '@/core/locale';
import type { EventRef } from '@/modules/fights';
import { pageUrl, paths, site, siteUrl } from './site';

/** What search engines read besides the page (schema.org), for `JsonLd`. Names and addresses only, never our numbers. */
const CONTEXT = 'https://schema.org';

/** Where a page is in the site. The front page goes first by itself. */
export const breadcrumbs = (
  locale: Locale,
  trail: readonly { readonly name: string; readonly path: string }[],
) => ({
  '@context': CONTEXT,
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: site.name, path: paths.home() }, ...trail].map(({ name, path }, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: pageUrl(locale, path),
  })),
});

/** The site itself, for the front page: the name to show over a result, and who is behind it. */
export const siteData = (locale: Locale) => ({
  '@context': CONTEXT,
  '@type': 'WebSite',
  name: site.name,
  url: pageUrl(locale, paths.home()),
  inLanguage: intlTag(locale),
  publisher: {
    '@type': 'Organization',
    name: site.name,
    url: pageUrl('en', paths.home()),
    logo: new URL('/brand/mark.png', siteUrl()).toString(),
    sameAs: site.socials.map(({ href }) => href),
  },
});

export function eventData(locale: Locale, { slug, name, date, promotion, venue, city }: EventRef) {
  const place = venue ?? city;
  return {
    '@context': CONTEXT,
    '@type': 'SportsEvent',
    name,
    sport: 'Mixed martial arts',
    startDate: date,
    url: pageUrl(locale, paths.fightEvent(slug)),
    organizer: { '@type': 'Organization', name: promotion.shortName },
    location: place ? { '@type': 'Place', name: place, address: city ?? undefined } : undefined,
  };
}
