/** The languages of the site. English has the plain address (`/rankings`), the others their own (`/pt/rankings`). */
export const LOCALES = ['en', 'pt', 'es', 'it', 'ru', 'fr', 'ja', 'zh'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

/**
 * The languages search engines may list. The others have an address too, for the readers, but ask not to be
 * listed: a young site with eight copies of each page looks like spam. Add one here once its texts were reviewed.
 */
export const SEARCH_LOCALES: readonly Locale[] = ['en', 'pt', 'es'];

/** The cookie with the reader's pick. */
export const LOCALE_COOKIE = 'locale';

/** Each language in its own words, for the picker. */
export const LOCALE_NAMES: Readonly<Record<Locale, string>> = {
  en: 'English',
  pt: 'Português',
  es: 'Español',
  it: 'Italiano',
  ru: 'Русский',
  fr: 'Français',
  ja: '日本語',
  zh: '中文',
};

const TAGS: Readonly<Record<Locale, string>> = {
  en: 'en-US',
  pt: 'pt-BR',
  es: 'es',
  it: 'it',
  ru: 'ru',
  fr: 'fr',
  ja: 'ja',
  zh: 'zh-CN',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** The BCP 47 tag for `Intl` and for the `lang` attribute. */
export function intlTag(locale: Locale): string {
  return TAGS[locale];
}

/** The reader's pick, or else the first language of the browser that we have, or else English. */
export function pickLocale(picked: string | undefined, acceptLanguage: string | null): Locale {
  if (isLocale(picked)) return picked;
  const wanted = (acceptLanguage ?? '')
    .split(',')
    .map((part) => {
      const [tag = '', ...params] = part.trim().split(';');
      const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
      return {
        language: tag.trim().toLowerCase().split('-')[0],
        weight: q ? Number(q.slice(2)) : 1,
      };
    })
    .filter(({ weight }) => weight > 0)
    .sort((a, b) => b.weight - a.weight);
  return wanted.map(({ language }) => language).find(isLocale) ?? DEFAULT_LOCALE;
}

/** A page of ours in a language. A file, the API, an anchor or another site has none: it comes back as it was. */
export function localePath(locale: Locale, address: string): string {
  const [pathname = ''] = address.split(/[?#]/);
  const isPage = /^\/(?!\/|api\/)[^.]*$/.test(pathname);
  if (locale === DEFAULT_LOCALE || !isPage) return address;
  return `/${locale}${pathname === '/' ? address.slice(1) : address}`;
}

/** The language written in an address, or null, and the address without it. */
export function splitLocalePath(pathname: string): {
  readonly locale: Locale | null;
  readonly path: string;
} {
  const [, first] = pathname.split('/');
  if (!isLocale(first)) return { locale: null, path: pathname };
  return { locale: first, path: pathname.slice(first.length + 1) || '/' };
}
