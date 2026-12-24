import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/core/locale';
import { divisionName } from './division';
import { DIVISIONS } from './rating';
import { wordsFor } from './words';

describe('divisionName', () => {
  it('knows every division of the rankings', () => {
    expect(Object.keys(wordsFor('en').division)).toEqual(expect.arrayContaining(DIVISIONS));
  });

  it('keeps the English names as the data writes them', () => {
    expect(divisionName("Women's Flyweight", 'en')).toBe("Women's Flyweight");
    expect(divisionName("Men's pound for pound", 'en')).toBe("Men's pound for pound");
    expect(divisionName("Women's pound for pound", 'en')).toBe("Women's pound for pound");
    expect(divisionName('Catchweight', 'en')).toBe('Catchweight');
    expect(divisionName('Open Weight', 'en')).toBe('Open Weight');
  });

  it('reads the name from the table of the language', () => {
    for (const locale of LOCALES) {
      expect(divisionName('Lightweight', locale)).toBe(wordsFor(locale).division.Lightweight);
    }
  });

  it('returns a name it does not know as it came', () => {
    expect(divisionName('Atomweight', 'pt')).toBe('Atomweight');
    expect(divisionName('constructor', 'pt')).toBe('constructor');
    expect(divisionName('', 'pt')).toBe('');
  });
});

describe('stanceName', () => {
  it('names a stance the data knows, and keeps any other as it came', async () => {
    const { stanceName } = await import('./division');

    expect(stanceName('Southpaw', 'en')).toBe('Southpaw');
    expect(stanceName('Crouching', 'en')).toBe('Crouching');
  });
});
