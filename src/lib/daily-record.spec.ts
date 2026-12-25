import { describe, expect, it } from 'vitest';
import { minutesToMidnight, readRecord, squares, tally } from './daily-record';

const done = (guesses: number, state = 'solved') => ({
  guesses: Array.from({ length: guesses }, (_, i) => `g${i}`),
  state,
});

describe('readRecord', () => {
  it('reads what was saved, and drops what is not a game', () => {
    const saved = { '2026-12-25': done(2), nonsense: done(1), '2026-12-24': { guesses: 'x' } };

    expect(readRecord(JSON.stringify(saved))).toEqual({ '2026-12-25': done(2) });
    expect(readRecord(null)).toEqual({});
    expect(readRecord('{')).toEqual({});
    expect(readRecord('[]')).toEqual({});
    expect(readRecord('null')).toEqual({});
  });
});

describe('tally', () => {
  it('counts the days in a row up to today, or to yesterday while today is open', () => {
    const record = readRecord(
      JSON.stringify({
        '2026-12-20': done(1),
        '2026-12-22': done(6, 'lost'),
        '2026-12-23': done(4),
        '2026-12-24': done(3),
        '2026-12-25': done(2, 'playing'),
      }),
    );

    expect(tally(record, '2026-12-25')).toEqual({ inARow: 2, solved: 3, played: 4, best: 1 });
    expect(
      tally({ ...record, '2026-12-25': { guesses: ['a'], state: 'solved' } }, '2026-12-25'),
    ).toMatchObject({ inARow: 3, solved: 4, played: 5 });
    expect(
      tally({ ...record, '2026-12-25': { guesses: ['a'], state: 'lost' } }, '2026-12-25'),
    ).toMatchObject({ inARow: 0 });
  });

  it('is empty for someone new', () => {
    expect(tally({}, '2026-12-25')).toEqual({ inARow: 0, solved: 0, played: 0, best: null });
  });
});

describe('minutesToMidnight', () => {
  it('counts to midnight in New York', () => {
    expect(minutesToMidnight(new Date('2026-12-25T21:48:00Z'))).toBe(7 * 60 + 12);
    expect(minutesToMidnight(new Date('2026-12-25T05:00:00Z'))).toBe(24 * 60);
  });
});

describe('squares', () => {
  it('draws the card without the names', () => {
    expect(
      squares([
        [false, true],
        [true, true],
      ]),
    ).toBe('⬛🟨\n🟨🟨');
  });
});
