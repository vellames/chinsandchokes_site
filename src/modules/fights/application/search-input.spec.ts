import { describe, expect, it } from 'vitest';
import { parseFilter, parseLetter, parseName } from './search-input';

describe('search input', () => {
  it('cleans up what people type', () => {
    expect(parseName('  max   holloway ')).toBe('max holloway');
    expect(parseName(['  jon jones '])).toBe('jon jones');
    expect(parseName('   ')).toBeNull();
    expect(parseName(undefined)).toBeNull();
    expect(parseName('x'.repeat(500))).toHaveLength(60);
  });

  it('falls back to every fight for an unknown filter', () => {
    expect(parseFilter('finishes')).toBe('finishes');
    expect(parseFilter('drop table')).toBe('all');
    expect(parseFilter(undefined)).toBe('all');
  });

  it('only takes one plain letter', () => {
    expect([
      parseLetter('b'),
      parseLetter('B'),
      parseLetter('ab'),
      parseLetter(['b']),
      parseLetter(undefined),
    ]).toEqual(['b', null, null, null, null]);
  });
});
