import { describe, expect, it } from 'vitest';

/**
 * UTC rule: the tests run in UTC (vitest.config.mts sets TZ), so no code accidentally depends on
 * the machine's time zone. Time zones are applied explicitly (IANA names, `Intl`), never implicitly.
 */
describe('UTC conventions', () => {
  it('runs the tests in UTC, whatever the machine time zone', () => {
    expect(Intl.DateTimeFormat().resolvedOptions().timeZone).toBe('UTC');
    expect(new Date('2026-06-01T12:00:00Z').getHours()).toBe(12);
  });
});
