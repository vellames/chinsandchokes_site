import { describe, expect, it } from 'vitest';
import { anEventBody as body, anEventFight, someStats as stats } from '../testing/import-fixtures';
import { eventImportSchema } from './event-import';

describe('eventImportSchema', () => {
  it('takes the positions of a round, null positions, and an older export without them', () => {
    const [round] = anEventFight.rounds;
    const corner = {
      control: { clinch: 0, halfGuard: 0, guard: 0, side: 0, back: 30, mount: 0, ground: 0 },
      strikes: { head: 1, body: 0, leg: 0 },
    };
    const positions = { distance: 28, clinch: 0, ground: 30, a: corner, b: corner };
    const parse = (over: object) =>
      eventImportSchema.safeParse(body({ rounds: [{ ...round, ...over }] })).success;

    expect([parse({ positions }), parse({ positions: null }), parse({})]).toEqual([
      true,
      true,
      true,
    ]);
    expect(parse({ positions: { ...positions, clinch: -1 } })).toBe(false);
  });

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
