import { describe, expect, it } from 'vitest';
import { calibration, endingsByDivision, endingsByYear, type Outcome } from './numbers';

const anOutcome = (overrides: Partial<Outcome> = {}): Outcome => ({
  date: '2026-05-09',
  weightClass: 'Lightweight',
  method: 'decision_unanimous',
  winner: 'a',
  elo: null,
  ...overrides,
});

/** A fight between rated fighters: corner a at `a` points, corner b at `b`. */
const rated = (a: number, b: number, winner: Outcome['winner'], number = 10) =>
  anOutcome({ winner, elo: { a: { before: a, number }, b: { before: b, number } } });

describe('endingsByYear', () => {
  it('counts knockouts, submissions and fights that went to the judges, oldest year first', () => {
    const outcomes = [
      anOutcome({ date: '2026-01-10', method: 'ko_tko' }),
      anOutcome({ date: '2026-03-10', method: 'submission' }),
      anOutcome({ date: '2026-05-10', method: 'decision_split' }),
      anOutcome({ date: '2026-07-10', method: 'draw', winner: null }),
      anOutcome({ date: '2026-09-10', method: 'dq' }),
      anOutcome({ date: '2025-01-10', method: 'ko_tko' }),
    ];

    expect(endingsByYear(outcomes)).toEqual([
      { label: '2025', fights: 1, knockouts: 1, submissions: 0, decisions: 0 },
      { label: '2026', fights: 5, knockouts: 1, submissions: 1, decisions: 2 },
    ]);
  });

  it('leaves out the fights with no result', () => {
    const outcomes = [anOutcome({ method: 'no_contest', winner: null })];

    expect(endingsByYear(outcomes)).toEqual([]);
  });
});

describe('endingsByDivision', () => {
  it('lists the divisions from the lightest up, men first, when they have enough fights', () => {
    const outcomes = [
      anOutcome({ weightClass: 'Heavyweight', method: 'ko_tko' }),
      anOutcome({ weightClass: 'Heavyweight' }),
      anOutcome({ weightClass: "Women's Strawweight" }),
      anOutcome({ weightClass: "Women's Strawweight", method: 'submission' }),
      anOutcome({ weightClass: 'Flyweight' }),
      anOutcome({ weightClass: 'Flyweight' }),
      anOutcome({ weightClass: 'Catch Weight' }),
    ];

    expect(endingsByDivision(outcomes, 2)).toEqual([
      { label: 'Flyweight', fights: 2, knockouts: 0, submissions: 0, decisions: 2 },
      { label: 'Heavyweight', fights: 2, knockouts: 1, submissions: 0, decisions: 1 },
      { label: "Women's Strawweight", fights: 2, knockouts: 0, submissions: 1, decisions: 1 },
    ]);
  });
});

describe('calibration', () => {
  it('groups the fights by the chance our Elo gave the favorite and counts how often it won', () => {
    // 100 points apart is 56%, 400 is 74%.
    const outcomes = [rated(1600, 1500, 'a'), rated(1500, 1600, 'a'), rated(1500, 1900, 'b')];

    const { bands, favorites } = calibration(outcomes, 3);

    expect(bands.map(({ from, to, fights, won }) => [from, to, fights, won])).toEqual([
      [55, 60, 2, 1],
      [70, 75, 1, 1],
    ]);
    expect(bands[0]?.said).toBeCloseTo(0.5636, 3);
    expect(favorites).toEqual({ same: 2, total: 3 });
  });

  it('puts every chance from 75% up in the last band', () => {
    const { bands } = calibration([rated(2400, 1500, 'a')], 3);

    expect(bands.map(({ from, to }) => [from, to])).toEqual([[75, 100]]);
  });

  it('skips fights with no winner, no Elo, the same Elo or a fighter with too few rated nights', () => {
    const outcomes = [
      rated(1600, 1500, null),
      anOutcome(),
      rated(1500, 1500, 'a'),
      rated(1600, 1500, 'a', 3),
    ];

    expect(calibration(outcomes, 3)).toEqual({ bands: [], favorites: { same: 0, total: 0 } });
  });
});
