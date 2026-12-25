import { cacheLife } from 'next/cache';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { currentYear } from './current-year';

vi.mock('next/cache', () => ({ cacheLife: vi.fn() }));

describe('currentYear', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('is the year in Eastern Time, whatever the machine says', async () => {
    vi.setSystemTime(new Date('2027-01-01T04:59:00Z'));
    expect(await currentYear()).toBe('2026');

    vi.setSystemTime(new Date('2027-01-01T05:00:00Z'));
    expect(await currentYear()).toBe('2027');
  });

  it('is worked out again every day, so a static page turns the year by itself', async () => {
    await currentYear();

    expect(cacheLife).toHaveBeenCalledWith('days');
  });
});
