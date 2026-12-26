/** The languages of the site. English has the plain address (`/rankings`), the others their own (`/pt/rankings`). */
export const LOCALES = [
  'en',
  'pt',
  'es',
  'it',
  'ru',
  'fr',
  'ja',
  'zh',
  'de',
  'nl',
  'sv',
  'id',
  'ko',
  'cs',
  'pl',
  'tr',
] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

/**
 * The languages search engines may list: the ones whose texts were reviewed against English. The others have an
 * address too, for the readers, but ask not to be listed: a young site with sixteen copies of each page looks like
 * spam. Add one here once its texts were reviewed.
 */
export const SEARCH_LOCALES: readonly Locale[] = ['en', 'pt', 'es', 'it', 'ru', 'fr', 'ja', 'zh'];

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
  de: 'Deutsch',
  nl: 'Nederlands',
  sv: 'Svenska',
  id: 'Bahasa Indonesia',
  ko: '한국어',
  cs: 'Čeština',
  pl: 'Polski',
  tr: 'Türkçe',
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
  de: 'de',
  nl: 'nl',
  sv: 'sv',
  id: 'id',
  ko: 'ko',
  cs: 'cs',
  pl: 'pl',
  tr: 'tr',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** The BCP 47 tag for `Intl` and for the `lang` attribute. */
export function intlTag(locale: Locale): string {
  return TAGS[locale];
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
