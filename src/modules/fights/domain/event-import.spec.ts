import { describe, expect, it } from 'vitest';
import { anEventBody as body, someStats as stats } from '../testing/import-fixtures';
import { eventImportSchema } from './event-import';

describe('eventImportSchema', () => {
  it('accepts a finished event', () => {
    expect(eventImportSchema.safeParse(body()).success).toBe(true);
  });

  it('accepts an old fight with a long round, no round length and no control time', () => {
    const old = { ...stats, controlSeconds: null };
    const rounds = [
      {
        number: 1,
        seconds: null,
        groundSeconds: null,
        stats: { a: old, b: old },
        takedowns: null,
        ai: null,
      },
    ];
    expect(eventImportSchema.safeParse(body({ endSecond: 1080, rounds })).success).toBe(true);
    expect(eventImportSchema.safeParse(body({ rounds: [] })).success).toBe(true);
  });

  it('refuses fighters or judges that are not in the lists', () => {
    const result = eventImportSchema.safeParse(
      body({ b: 99, scores: [{ judge: 7, round: 1, a: 10, b: 9 }] }),
    );
    expect(result.error?.issues[0]?.message).toBe('Not in the lists: fighter 99, judge 7');
  });

  it('refuses impossible values', () => {
    for (const over of [
      { slug: 'A vs B' },
      { method: 'robbery' },
      { endSecond: 1801 },
      { endRound: 6 },
    ]) {
      expect(eventImportSchema.safeParse(body(over)).success).toBe(false);
    }
  });
});
