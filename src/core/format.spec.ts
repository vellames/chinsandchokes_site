import { describe, expect, it } from 'vitest';
import { formatNumber, plural } from './format';

describe('formatNumber', () => {
  it('groups the digits the way the language does', () => {
    expect(formatNumber(12345, 'en')).toBe('12,345');
    expect(formatNumber(12345, 'pt')).toBe('12.345');
  });

  it('takes the options of Intl', () => {
    expect(formatNumber(0.256, 'en', { style: 'percent' })).toBe('26%');
  });
});

describe('plural', () => {
  it('picks the form the language asks for', () => {
    const fights = { one: 'бой', few: 'боя', many: 'боёв', other: 'боя' };

    expect([1, 3, 5, 21].map((n) => plural('ru', n, fights))).toEqual([
      'бой',
      'боя',
      'боёв',
      'бой',
    ]);
    expect(plural('en', 1, { one: 'fight', other: 'fights' })).toBe('fight');
    expect(plural('en', 2, { one: 'fight', other: 'fights' })).toBe('fights');
  });

  it('falls back to the form every language has', () => {
    expect(plural('ja', 1, { other: '試合' })).toBe('試合');
    expect(plural('ru', 3, { one: 'бой', other: 'боёв' })).toBe('боёв');
  });
});
