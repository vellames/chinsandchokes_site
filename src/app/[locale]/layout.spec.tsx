import { within } from '@testing-library/react';
import { prerender } from 'react-dom/static';
import { describe, expect, it, vi } from 'vitest';
import { THEME_SCRIPT } from '@/lib/theme';
import { LOCALES } from '@/core/locale';
import { CLIENT_MESSAGES } from '@/i18n/messages/client';
import { testLocale } from '@/testing/locale';
import RootLayout, { generateMetadata, generateStaticParams, viewport } from './layout';

// next/font only works through the Next compiler: here each font is just its CSS variable class.
vi.mock('next/font/google', () => ({
  Inter: () => ({ variable: 'font-inter' }),
  Barlow_Condensed: () => ({ variable: 'font-barlow' }),
}));
vi.mock('@vercel/analytics/next', () => ({ Analytics: () => null }));
vi.mock('@/lib/current-year', () => ({ currentYear: async () => '2026' }));
vi.mock('next/navigation', () => ({ usePathname: () => '/news' }));

/**
 * The layout renders `<html>`, which a container `<div>` would drop: the whole document is parsed
 * apart, and its body is copied into the test document, where the queries by role work.
 */
async function renderDocument() {
  const { prelude } = await prerender(
    <RootLayout params={Promise.resolve({ locale: testLocale.get() })}>
      <p>The page</p>
    </RootLayout>,
  );
  const html = await new Response(prelude).text();
  const parsed = new DOMParser().parseFromString(html, 'text/html');
  const body = document.createElement('div');
  body.innerHTML = parsed.body.innerHTML;
  document.body.append(body);
  return { html: parsed.documentElement, head: parsed.head, body };
}

describe('root layout', () => {
  it('is an English document with both fonts', async () => {
    const { html } = await renderDocument();

    expect(html.getAttribute('lang')).toBe('en-US');
    expect(html.classList.contains('font-inter')).toBe(true);
    expect(html.classList.contains('font-barlow')).toBe(true);
  });

  it('is a document in the language of the page, and tells the client components', async () => {
    testLocale.set('pt');

    const { html, body } = await renderDocument();

    expect(html.getAttribute('lang')).toBe('pt-BR');
    expect(within(body).getByRole('combobox', { name: CLIENT_MESSAGES.pt.language })).toHaveValue(
      'pt',
    );
  });

  it('builds one copy of the site per language', () => {
    expect(generateStaticParams()).toEqual(LOCALES.map((locale) => ({ locale })));
  });

  it('sets the theme the reader picked before the first paint', async () => {
    const { head } = await renderDocument();

    expect(head.querySelector('script')?.textContent).toBe(THEME_SCRIPT);
  });

  it('puts the page in the main landmark, between the header and the footer', async () => {
    const body = within((await renderDocument()).body);

    const main = body.getByRole('main');
    expect(main).toHaveAttribute('id', 'main');
    expect(main).toHaveTextContent('The page');
    expect(
      main.compareDocumentPosition(body.getByRole('banner')) & Node.DOCUMENT_POSITION_PRECEDING,
    ).toBeTruthy();
    expect(
      main.compareDocumentPosition(body.getByRole('contentinfo')) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('starts with a link that skips to the content', async () => {
    const { body } = await renderDocument();

    const skip = within(body).getByRole('link', { name: 'Skip to content' });
    expect(skip).toHaveAttribute('href', '#main');
    expect(body.firstElementChild).toBe(skip);
  });

  it('marks the open section in the header', async () => {
    const header = within(within((await renderDocument()).body).getByRole('banner'));

    expect(header.getByRole('link', { name: 'News' })).toHaveAttribute('aria-current', 'page');
    expect(header.getByRole('link', { name: 'Rankings' })).not.toHaveAttribute('aria-current');
  });

  describe('metadata', () => {
    it('names the site, and lets each page put its own title before the name', async () => {
      const metadata = await generateMetadata();

      expect(metadata.title).toEqual({
        default: 'Chins & Chokes — From striking to grappling',
        template: '%s | Chins & Chokes',
      });
      expect(metadata.applicationName).toBe('Chins & Chokes');
      expect(metadata.description).toMatch(/An Elo for every UFC fighter/);
    });

    it.each(['en', 'pt', 'es', 'it', 'ru', 'fr', 'ja', 'zh'] as const)(
      'may be listed by search engines in %s',
      async (locale) => {
        testLocale.set(locale);

        expect((await generateMetadata()).robots).toBeUndefined();
      },
    );

    it('asks not to be listed in the languages still under review', async () => {
      testLocale.set('de');

      const metadata = await generateMetadata();

      expect(metadata.robots).toEqual({ index: false, follow: true });
      expect(metadata.openGraph).toMatchObject({ locale: 'de' });
    });

    it('resolves relative addresses against the public origin', async () => {
      const metadata = await generateMetadata();

      expect(metadata.metadataBase).toBeInstanceOf(URL);
    });

    it('announces the RSS feed', async () => {
      const metadata = await generateMetadata();

      expect(metadata.alternates?.types).toEqual({
        'application/rss+xml': [{ url: '/feed.xml', title: 'Chins & Chokes' }],
      });
    });

    it('shares with the default picture, as a large card', async () => {
      const metadata = await generateMetadata();

      expect(metadata.openGraph).toMatchObject({
        type: 'website',
        siteName: 'Chins & Chokes',
        locale: 'en_US',
        images: [{ url: '/brand/og-default.jpg', width: 1200, height: 630, alt: 'Chins & Chokes' }],
      });
      expect(metadata.twitter).toEqual({ card: 'summary_large_image' });
    });
  });

  it('supports both color schemes, with the charcoal of the header in the browser bar', () => {
    expect(viewport).toEqual({ themeColor: '#121312', colorScheme: 'light dark' });
  });
});
