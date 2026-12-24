import { type NextRequest, NextResponse } from 'next/server';
import { LOCALE_COOKIE, LOCALES, pickLocale } from '@/core/locale';

/**
 * Every page lives under `app/[locale]`, and the address never shows it: this picks the language (the
 * reader's cookie, or else the browser's, or else English) and serves `/<locale>/<address>` in place.
 * The pages stay static, one copy per language.
 */
const SHARE_PICTURE = new RegExp(`^/(${LOCALES.join('|')})/(.+/)?opengraph-image`);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Next writes this address itself, from the route, so the language is already in it.
  if (SHARE_PICTURE.test(pathname)) return NextResponse.next();
  const locale = pickLocale(
    request.cookies.get(LOCALE_COOKIE)?.value,
    request.headers.get('accept-language'),
  );
  const url = request.nextUrl.clone();
  url.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Not the API, not the build files, not a file (the feed, the sitemap, an icon, a drawing).
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
