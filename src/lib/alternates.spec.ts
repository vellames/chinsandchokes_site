import { describe, expect, it } from 'vitest';
import { testLocale } from '@/testing/locale';
import { pageAlternates, storyAlternates } from './alternates';

const LANGUAGES = {
  en: '/rankings',
  pt: '/pt/rankings',
  es: '/es/rankings',
  it: '/it/rankings',
  ru: '/ru/rankings',
  fr: '/fr/rankings',
  ja: '/ja/rankings',
  zh: '/zh/rankings',
  'x-default': '/rankings',
};

describe('pageAlternates', () => {
  it('names the address of the page and the same page in each language search engines may list', async () => {
    const alternates = await pageAlternates('/rankings');

    expect(alternates.canonical).toBe('/rankings');
    expect(alternates.languages).toEqual(LANGUAGES);
  });

  it('is its own address in another language, with the same list', async () => {
    testLocale.set('pt');

    const alternates = await pageAlternates('/rankings');

    expect(alternates.canonical).toBe('/pt/rankings');
    expect(alternates.languages).toEqual(LANGUAGES);
  });

  it('is in no list in a language search engines are told to skip', async () => {
    testLocale.set('de');

    const alternates = await pageAlternates('/rankings');

    expect(alternates.canonical).toBe('/de/rankings');
    expect(alternates.languages).toBeUndefined();
  });

  it('keeps the feed, which a page would take from the layout otherwise', async () => {
    expect((await pageAlternates('/rankings')).types).toEqual({
      'application/rss+xml': [{ url: '/feed.xml', title: 'Chins & Chokes' }],
    });
  });
});

describe('storyAlternates', () => {
  it('points every language at the one the story was written in', () => {
    testLocale.set('pt');

    const alternates = storyAlternates('/news/gane-keeps-belt');

    expect(alternates.canonical).toBe('/news/gane-keeps-belt');
    expect(alternates.languages).toBeUndefined();
    expect(alternates.types).toBeDefined();
  });
});
