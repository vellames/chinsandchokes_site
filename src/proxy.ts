import { type NextRequest, NextResponse } from 'next/server';
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  localePath,
  LOCALES,
  pickLocale,
  splitLocalePath,
} from '@/core/locale';

/** Next writes the address of a share picture itself, from the route, so it has "en" in it too. */
const SHARE_PICTURE = new RegExp(`^/(${LOCALES.join('|')})/(.+/)?opengraph-image`);

/**
 * Every page lives under `app/[locale]`, and each language has its address: English the plain one
 * (`/rankings`), the others with their code in front (`/pt/rankings`).
 *
 * An address with a language shows that language, whatever the reader picked. The plain one is served from
 * `/en`, unless the reader's cookie, or else the browser, asks for another language: then it sends the reader
 * there. A crawler says nothing, so it gets English. The pages stay static, one copy per language.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  if (SHARE_PICTURE.test(url.pathname)) return NextResponse.next();

  const { locale: written, path } = splitLocalePath(url.pathname);
  if (written === DEFAULT_LOCALE) {
    url.pathname = path;
    return NextResponse.redirect(url, 308);
  }
  if (written) return NextResponse.next();

  const wanted = pickLocale(
    request.cookies.get(LOCALE_COOKIE)?.value,
    request.headers.get('accept-language'),
  );
  // A server action posts to the page it is on: only a visit may be sent somewhere else.
  if (wanted !== DEFAULT_LOCALE && ['GET', 'HEAD'].includes(request.method)) {
    url.pathname = localePath(wanted, path);
    return NextResponse.redirect(url, 307);
  }
  url.pathname = path === '/' ? `/${DEFAULT_LOCALE}` : `/${DEFAULT_LOCALE}${path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Not the API, not the build files, not a file (the feed, a sitemap, an icon, a drawing).
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
