import { readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCALE, LOCALES } from '@/core/locale';
import { MESSAGES } from '@/i18n/messages';
import { CLIENT_MESSAGES } from '@/i18n/messages/client';
import { wordsFor } from '@/modules/fights/domain/words';

/**
 * Translation rules: every page is under `app/[locale]`, and every language says everything English says.
 * The types already make each table complete; this checks what a type cannot: that an entry was really
 * translated, and that a sentence keeps the marks (`<link>...</link>`) its component fills in.
 */
type Table = { readonly [key: string]: unknown };
type Leaf = { readonly path: string; readonly value: unknown };

function leaves(table: Table, prefix = ''): Leaf[] {
  return Object.entries(table).flatMap(([key, value]) =>
    typeof value === 'object' && value !== null
      ? leaves(value as Table, `${prefix}${key}.`)
      : [{ path: `${prefix}${key}`, value }],
  );
}

const marks = (text: string) => [...text.matchAll(/<(\w+)>/g)].map(([, name]) => name).sort();
const OTHERS = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE);

const TABLES = [
  { name: 'messages', of: (locale: (typeof LOCALES)[number]) => MESSAGES[locale] as Table },
  {
    name: 'domain words',
    of: (locale: (typeof LOCALES)[number]) => wordsFor(locale) as unknown as Table,
  },
] as const;

describe('i18n conventions', () => {
  it('keeps every page under app/[locale], so each one has its language', () => {
    const app = join(process.cwd(), 'src/app');
    const pages = readdirSync(app, { recursive: true, encoding: 'utf8' })
      .filter((file) => /(^|\/)(page|layout|not-found|error)\.tsx$/.test(file))
      .map((file) => relative(app, join(app, file)));

    expect(pages.length).toBeGreaterThan(20);
    expect(pages.filter((file) => !file.startsWith('[locale]/'))).toEqual([]);
  });

  it('sends the browser the client words only, the same ones the server has', () => {
    for (const locale of LOCALES) expect(CLIENT_MESSAGES[locale]).toBe(MESSAGES[locale].client);
  });

  describe.each(TABLES)('$name', ({ of }) => {
    const english = leaves(of(DEFAULT_LOCALE));

    it('has something to say', () => {
      expect(english.length).toBeGreaterThan(20);
      expect(english.filter(({ value }) => value === '')).toEqual([]);
    });

    it.each(OTHERS)('%s has every entry of English, in the same form', (locale) => {
      const theirs = new Map(leaves(of(locale)).map(({ path, value }) => [path, value]));

      const wrong = english
        .filter(({ path, value }) => typeof theirs.get(path) !== typeof value)
        .map(({ path }) => path);

      expect(wrong).toEqual([]);
      expect(theirs.size).toBe(english.length);
    });

    it.each(OTHERS)('%s keeps the marks of each sentence', (locale) => {
      const theirs = new Map(leaves(of(locale)).map(({ path, value }) => [path, value]));

      const wrong = english
        .filter(
          ({ path, value }) =>
            typeof value === 'string' &&
            marks(value).join() !== marks(String(theirs.get(path))).join(),
        )
        .map(({ path }) => path);

      expect(wrong).toEqual([]);
    });

    it.each(OTHERS)('%s is translated, not a copy of English', (locale) => {
      const theirs = new Map(leaves(of(locale)).map(({ path, value }) => [path, value]));
      // A word or a term may be the same in two languages ("Elo", "Pound for pound"), and so is the name of a
      // fight ("Matt Serra vs. Georges St-Pierre"); a sentence is not.
      const sentences = english.filter(
        ({ value }) =>
          typeof value === 'string' &&
          value.trim().split(/\s+/).length >= 4 &&
          !value.includes(' vs. '),
      );

      const copied = sentences.filter(({ path, value }) => theirs.get(path) === value);

      expect(copied.map(({ path }) => path)).toEqual([]);
    });
  });
});
