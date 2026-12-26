import { type NextRequest, NextResponse } from 'next/server';
import { DEFAULT_LOCALE, LOCALES, splitLocalePath } from '@/core/locale';

/** Next writes the address of a share picture itself, from the route, so it has "en" in it too. */
const SHARE_PICTURE = new RegExp(`^/(${LOCALES.join('|')})/(.+/)?opengraph-image`);

/**
 * Every page lives under `app/[locale]`, and each language has its address: English the plain one
 * (`/rankings`), the others with their code in front (`/pt/rankings`).
 *
 * The address alone decides: `/pt/rankings` is Portuguese and the plain one is English, whatever the browser asks for
 * or the reader picked before. The pages stay static, one copy per language.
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

  url.pathname = path === '/' ? `/${DEFAULT_LOCALE}` : `/${DEFAULT_LOCALE}${path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Not the API, not the build files, not a file (the feed, a sitemap, an icon, a drawing).
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
