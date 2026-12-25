import { describe, expect, it } from 'vitest';
import { formatDate, formatDateTime, formatDay, formatLongDay, formatMonth } from './dates';

describe('dates', () => {
  it('shows the Eastern Time calendar day, not the UTC one', () => {
    // 02:00 UTC on Nov 23 is still Nov 22 in New York.
    expect(formatDate(new Date('2026-11-23T02:00:00Z'), 'en')).toBe('Nov 22, 2026');
  });

  it('labels the time zone', () => {
    expect(formatDateTime(new Date('2026-11-22T20:05:00Z'), 'en')).toBe(
      'Nov 22, 2026, 3:05 PM EST',
    );
  });

  it('keeps a calendar day on its day', () => {
    expect(formatDay('2026-05-09', 'en')).toBe('May 9, 2026');
  });

  it('writes the date the way each language does', () => {
    const date = new Date('2026-11-23T02:00:00Z');

    expect(formatDate(date, 'pt')).toBe('22 de nov. de 2026');
    expect(formatDate(date, 'ja')).toBe('2026年11月22日');
    expect(formatDay('2026-05-09', 'fr')).toBe('9 mai 2026');
    expect(formatDay('2026-05-09', 'en')).toBe('May 9, 2026');
  });

  it('writes a whole month for a title, and a month alone', () => {
    expect(formatLongDay('2020-07-09', 'en')).toBe('July 9, 2020');
    expect(formatLongDay('2020-07-09', 'pt')).toBe('9 de julho de 2020');
    expect(formatMonth('2020-10-24', 'en')).toBe('Oct 2020');
  });
});
