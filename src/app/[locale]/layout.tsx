import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Inter } from 'next/font/google';
import { SiteFooter } from '@/components/organisms/site-footer/site-footer';
import { SiteHeader } from '@/components/organisms/site-header/site-header';
import { intlTag, LOCALES, SEARCH_LOCALES } from '@/core/locale';
import { LocaleProvider } from '@/i18n/client';
import { getLocale, getT, useLocale, useT } from '@/i18n/server';
import { FEED } from '@/lib/alternates';
import { site, siteUrl } from '@/lib/site';
import { THEME_SCRIPT } from '@/lib/theme';
import '../globals.css';

// Neither font has Japanese or Chinese, and the display one has no Cyrillic: those fall back to the system's.
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  display: 'swap',
});
const barlow = Barlow_Condensed({
  variable: '--font-barlow',
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '800'],
  style: ['normal', 'italic'],
  display: 'swap',
});

/** One copy of every page per language; src/proxy.ts says which one an address shows. */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { tagline, description } = (await getT()).chrome;
  const locale = await getLocale();
  return {
    metadataBase: siteUrl(),
    title: { default: `${site.name} — ${tagline}`, template: `%s | ${site.name}` },
    description,
    applicationName: site.name,
    ...(!SEARCH_LOCALES.includes(locale) && { robots: { index: false, follow: true } }),
    alternates: { types: FEED },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: intlTag(locale).replace('-', '_'),
      images: [{ url: '/brand/og-default.jpg', width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export const viewport: Viewport = { themeColor: '#121312', colorScheme: 'light dark' };

export default function RootLayout({ children }: LayoutProps<'/[locale]'>) {
  const locale = useLocale();
  const t = useT().chrome;
  return (
    // The script below may set data-theme before React wakes up.
    <html
      lang={intlTag(locale)}
      className={`${inter.variable} ${barlow.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="kicker sr-only bg-lime px-4 py-2 text-charcoal focus:not-sr-only focus:absolute focus:z-50"
        >
          {t.skipToContent}
        </a>
        <LocaleProvider locale={locale}>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  );
}
