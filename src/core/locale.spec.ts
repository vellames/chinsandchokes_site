import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LOCALE,
  intlTag,
  isLocale,
  LOCALE_NAMES,
  localePath,
  LOCALES,
  type Locale,
  pickLocale,
  SEARCH_LOCALES,
  splitLocalePath,
} from './locale';

describe('locales', () => {
  it('are the eight languages of the site, English first', () => {
    expect(LOCALES).toEqual(['en', 'pt', 'es', 'it', 'ru', 'fr', 'ja', 'zh']);
    expect(DEFAULT_LOCALE).toBe('en');
  });

  it('are named in their own language', () => {
    expect(LOCALE_NAMES).toEqual({
      en: 'English',
      pt: 'Português',
      es: 'Español',
      it: 'Italiano',
      ru: 'Русский',
      fr: 'Français',
      ja: '日本語',
      zh: '中文',
    });
  });

  it('tells a locale from any other value', () => {
    expect(isLocale('pt')).toBe(true);
    expect(isLocale('de')).toBe(false);
    expect(isLocale('toString')).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });

  it('has a tag for dates, numbers and the lang attribute', () => {
    const tags = LOCALES.map((locale: Locale) => intlTag(locale));

    expect(tags).toEqual(['en-US', 'pt-BR', 'es', 'it', 'ru', 'fr', 'ja', 'zh-CN']);
  });
});

describe('pickLocale', () => {
  it('takes what the reader picked', () => {
    expect(pickLocale('ja', 'pt-BR,pt;q=0.9')).toBe('ja');
  });

  it('ignores a pick we do not have', () => {
    expect(pickLocale('de', 'fr')).toBe('fr');
  });

  it('follows the browser, best language first', () => {
    expect(pickLocale(undefined, 'de-DE,de;q=0.9,es-MX;q=0.8,en;q=0.7')).toBe('es');
    expect(pickLocale(undefined, 'en;q=0.5,ru;q=0.9')).toBe('ru');
    expect(pickLocale(undefined, 'zh-TW')).toBe('zh');
  });

  it('skips a language the browser refuses', () => {
    expect(pickLocale(undefined, 'pt;q=0,it')).toBe('it');
  });

  it('is English when nothing matches', () => {
    expect(pickLocale(undefined, null)).toBe('en');
    expect(pickLocale(undefined, 'de,*;q=0.5')).toBe('en');
    expect(pickLocale(undefined, ';;,')).toBe('en');
  });
});

describe('localePath', () => {
  it('leaves an English address as it is', () => {
    expect(localePath('en', '/fighters/bia-braga')).toBe('/fighters/bia-braga');
    expect(localePath('en', '/')).toBe('/');
  });

  it('puts any other language in front, and keeps the rest', () => {
    expect(localePath('pt', '/')).toBe('/pt');
    expect(localePath('pt', '/news?page=2')).toBe('/pt/news?page=2');
    expect(localePath('ja', '/compare/a-vs-b#shared')).toBe('/ja/compare/a-vs-b#shared');
    expect(localePath('es', '/?a=1')).toBe('/es?a=1');
  });

  it('leaves alone what has no language: a file, the API, a part of the page, another site', () => {
    for (const address of [
      '/feed.xml',
      '/fighters/bia-braga.webp',
      '/api/daily/picture/2026-12-01/1',
      '#shared',
      'https://www.instagram.com/chinsandchokes',
      '//cdn.test/a',
    ])
      expect(localePath('pt', address)).toBe(address);
  });

  it('is not fooled by a dot after the path', () => {
    expect(localePath('pt', '/fighters?name=B.J.')).toBe('/pt/fighters?name=B.J.');
  });
});

describe('splitLocalePath', () => {
  it('takes the language out of an address', () => {
    expect(splitLocalePath('/pt')).toEqual({ locale: 'pt', path: '/' });
    expect(splitLocalePath('/pt/rankings/lightweight')).toEqual({
      locale: 'pt',
      path: '/rankings/lightweight',
    });
  });

  it('finds none in an address without it, even one that starts with the same letters', () => {
    expect(splitLocalePath('/')).toEqual({ locale: null, path: '/' });
    expect(splitLocalePath('/ptarmigan')).toEqual({ locale: null, path: '/ptarmigan' });
  });
});

describe('SEARCH_LOCALES', () => {
  it('are the languages search engines may list, English first', () => {
    expect(SEARCH_LOCALES).toEqual(['en', 'pt', 'es']);
  });
});
