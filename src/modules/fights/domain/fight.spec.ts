import { describe, expect, it } from 'vitest';
import { yearsOf } from './fight';

describe('yearsOf', () => {
  it('lists each year once, in the order of the events', () => {
    const events = [{ date: '2026-02-01' }, { date: '2026-01-01' }, { date: '2025-01-01' }];

    expect(yearsOf(events)).toEqual(['2026', '2025']);
  });
});
