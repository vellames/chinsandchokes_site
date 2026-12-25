import { describe, expect, it } from 'vitest';
import { aBoutImport as bout, aFighterImport as fighter } from '../testing/import-fixtures';
import { fightersImportSchema } from './fighter-import';

describe('fightersImportSchema', () => {
  it('accepts a profile with fights in other promotions', () => {
    expect(fightersImportSchema.safeParse({ fighters: [fighter] }).success).toBe(true);
    expect(
      fightersImportSchema.safeParse({ fighters: [{ ...fighter, record: null, bouts: [] }] })
        .success,
    ).toBe(true);
  });

  it('takes a picture with or without its credit, and only from our own folder', () => {
    const photo = {
      url: '/fighters/ana-silva.webp',
      author: 'Jane Doe',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:A.jpg',
    };
    const accepts = (value: unknown) =>
      fightersImportSchema.safeParse({ fighters: [{ ...fighter, photo: value }] }).success;
    expect(accepts(photo)).toBe(true);
    expect(accepts(null)).toBe(true);
    expect(accepts({ ...photo, licenseUrl: null })).toBe(true);
    expect(accepts({ url: photo.url })).toBe(true);
    expect(accepts({ ...photo, author: null, license: null, sourceUrl: null })).toBe(true);
    expect(accepts({ ...photo, author: '' })).toBe(false);
    expect(accepts({ ...photo, url: 'https://ufc.com/ana.png' })).toBe(false);
  });

  it('refuses incomplete records and impossible values', () => {
    for (const over of [
      { record: { wins: 1 } },
      { heightInches: 7 },
      { bouts: [{ ...bout, result: 'robbery' }] },
      { birthDate: '1990-02-30' },
    ]) {
      expect(fightersImportSchema.safeParse({ fighters: [{ ...fighter, ...over }] }).success).toBe(
        false,
      );
    }
  });
});
