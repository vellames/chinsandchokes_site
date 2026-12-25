import { describe, expect, it } from 'vitest';
import type { Corner } from './fight';
import { closestFirst, type JudgedDecision, matchesClose, parseCloseFilter } from './closest';

/** aDecision('x', ['aab', 'bbb', 'aba'], [0.6, 0.7, 0.8]): one string per round, one letter per judge. */
const aDecision = (
  fightId: string,
  rounds: readonly string[],
  confidence: readonly (number | null)[] = rounds.map(() => 0.8),
  overrides: Partial<JudgedDecision> = {},
): JudgedDecision => ({
  fightId,
  date: '2020-03-07',
  division: 'Lightweight',
  isTitle: false,
  rounds: rounds.map((letters, i) => ({
    picks: [...letters].map((l) => (l === '-' ? null : (l as Corner))),
    confidence: confidence[i] ?? null,
  })),
  ...overrides,
});

describe('closestFirst', () => {
  it('puts first the fight where the judges split the most rounds', () => {
    const order = closestFirst([
      aDecision('one', ['aab', 'aaa', 'bbb']),
      aDecision('five', ['aab', 'abb', 'aab', 'bba', 'aab']),
      aDecision('three', ['aab', 'abb', 'aab']),
    ]);

    expect(order.map((f) => [f.fightId, f.split, f.rounds])).toEqual([
      ['five', 5, 5],
      ['three', 3, 3],
      ['one', 1, 3],
    ]);
  });

  it('breaks a tie with how unsure our AI judge was, on average', () => {
    const order = closestFirst([
      aDecision('sure', ['aab', 'aaa', 'aaa'], [0.9, 0.9, 0.9]),
      aDecision('unsure', ['aab', 'aaa', 'aaa'], [0.5, 0.6, 0.7]),
    ]);

    expect(order.map((f) => f.fightId)).toEqual(['unsure', 'sure']);
    expect(order[0]?.sureness).toBeCloseTo(0.6);
  });

  it('counts an even round of one judge as a different winner', () => {
    expect(closestFirst([aDecision('even', ['aa-', 'aaa', 'aaa'])])[0]?.split).toBe(1);
  });

  it('leaves out short fights and the ones with a card or an AI round missing', () => {
    expect(
      closestFirst([
        aDecision('two rounds', ['aab', 'aab']),
        aDecision('two judges', ['ab', 'ab', 'ab']),
        aDecision('no ai', ['aab', 'aab', 'aab'], [0.8, null, 0.8]),
      ]),
    ).toEqual([]);
  });
});

describe('parseCloseFilter', () => {
  it.each([
    ['titles', { kind: 'titles' }],
    ['2020', { kind: 'year', year: '2020' }],
    ['womens-flyweight', { kind: 'division', slug: 'womens-flyweight' }],
    ['nonsense', { kind: 'all' }],
    [undefined, { kind: 'all' }],
    [['2020', '2021'], { kind: 'all' }],
  ])('reads %j', (value, filter) => {
    expect(parseCloseFilter(value)).toEqual(filter);
  });
});

describe('matchesClose', () => {
  const [fight] = closestFirst([aDecision('x', ['aab', 'aaa', 'aaa'], undefined)]);
  const matches = (show: string) => fight && matchesClose(fight, parseCloseFilter(show));

  it('keeps the fights of the list the reader picked', () => {
    expect(['all', '2020', 'lightweight'].map(matches)).toEqual([true, true, true]);
    expect(['titles', '2019', 'flyweight'].map(matches)).toEqual([false, false, false]);
  });
});
