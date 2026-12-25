import { type Locale, localePath } from '@/core/locale';
import { publicEnv } from '@/infra/config/public-env';

/** Public site settings. The tagline and the description here are the English ones, for the feed and the share pictures. */
export const site = {
  name: 'Chins & Chokes',
  tagline: 'From striking to grappling',
  description:
    'An Elo for every UFC fighter, an AI judge for every round, and the fight news that matters.',
  /** Audience is mostly in the US: times are shown in Eastern Time (persona/guideline.md). */
  timeZone: 'America/New_York',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/chinsandchokes' },
    { label: 'YouTube', href: 'https://www.youtube.com/@chinsandchokes' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@chinsandchokes' },
  ],
} as const;

/** Absolute origin of the site, for canonical URLs, the sitemap, the feed and Open Graph. */
export function siteUrl(): URL {
  const { NEXT_PUBLIC_SITE_URL: explicit, VERCEL_PROJECT_PRODUCTION_URL: vercel } = publicEnv();
  if (explicit) return new URL(explicit);
  if (vercel) return new URL(`https://${vercel}`);
  return new URL('http://localhost:3000');
}

/** The whole address of a page in a language, to share it or to name it in structured data. */
export const pageUrl = (locale: Locale, path: string): string =>
  new URL(localePath(locale, path), siteUrl()).toString();

export const paths = {
  home: () => '/',
  latest: (page = 1) => (page > 1 ? `/news?page=${page}` : '/news'),
  article: (slug: string) => `/news/${slug}`,
  category: (slug: string, page = 1) =>
    page > 1 ? `/category/${slug}?page=${page}` : `/category/${slug}`,
  tag: (slug: string, page = 1) => (page > 1 ? `/tag/${slug}?page=${page}` : `/tag/${slug}`),
  fights: () => '/fights',
  fightEvent: (event: string) => `/fights/${event}`,
  fightYear: (year: string) => `/fights/year/${year}`,
  fighters: () => '/fighters',
  fighter: (slug: string) => `/fighters/${slug}`,
  countries: () => '/countries',
  country: (slug: string) => `/countries/${slug}`,
  teams: () => '/teams',
  team: (slug: string) => `/teams/${slug}`,
  compare: () => '/compare',
  /** `pair` comes from matchups.pairSlug. */
  matchup: (pair: string) => `/compare/${pair}`,
  /** From one fighter to another through wins. `from` and `to` are slugs. */
  path: (from = '', to = '') =>
    from || to ? `/compare/path?${new URLSearchParams({ from, to })}` : '/compare/path',
  /** The fights that split the judges the most. `show` is "titles", a year or the slug of a division. */
  closest: (show?: string) => (show ? `/closest-fights?show=${show}` : '/closest-fights'),
  /** Who fights like a fighter: among the stars, or among everyone. */
  similar: (slug: string, everyone = false) =>
    `/fighters/${slug}/similar${everyone ? '?list=everyone' : ''}`,
  daily: () => '/daily',
  /** The drawing of the day after so many guesses, blurred on the server. */
  dailyPicture: (day: string, guesses: number) => `/api/daily/picture/${day}/${guesses}`,
  records: () => '/records',
  /** How fights end, and our Elo checked against the results. */
  numbers: () => '/numbers',
  eras: () => '/eras',
  /** `division` is the slug of a ranking list, like "lightweight". */
  era: (division: string) => `/eras/${division}`,
  /** How our Elo works: the method, with examples. */
  elo: () => '/elo',
  /** How the AI judge works. */
  judge: () => '/ai-judge',
  /** The official judges, by the numbers. */
  judges: () => '/judges',
  officialJudge: (slug: string) => `/judges/${slug}`,
  /** Where the drawings of the fighters come from. */
  imageCredits: () => '/image-credits',
  rankings: () => '/rankings',
  /** Our ranking of a division (a slug) on a day of the past ("2020-07-09"). */
  timeMachine: (day?: string, division?: string) =>
    day && division
      ? `/rankings/time-machine?${new URLSearchParams({ day, division })}`
      : '/rankings/time-machine',
  ranking: (slug: string) => `/rankings/${slug}`,
  /** The rankings of the other promotions: PFL, KSW... */
  leagues: () => '/leagues',
  league: (slug: string) => `/leagues/${slug}`,
  fight: (event: string, fight: string) => `/fights/${event}/${fight}`,
  feed: () => '/feed.xml',
};

/** Every news list, for the links between them. `latest` names the first one in the reader's language. */
export const newsSections = (
  categories: readonly { slug: string; name: string }[],
  latest: string,
) => [
  { href: paths.latest(), label: latest },
  ...categories.map((c) => ({ href: paths.category(c.slug), label: c.name })),
];
