import { describe, expect, it } from 'vitest';
import type { Corner } from './fight';
import { field, type JudgedRound, percent, side, tally } from './judge';

const judge = (name: string) => ({ slug: name.toLowerCase(), name });

let fights = 0;
/** aRound("aab", "a"): the picks of Ann, Bob and Cy, in that order, then our AI judge's. "x" is an even round. */
function aRound(
  picks: string,
  ai: Corner | null,
  overrides: Partial<JudgedRound> = {},
): JudgedRound {
  fights += 1;
  return {
    fightId: `fight-${fights}`,
    round: 1,
    date: '2026-05-09',
    picks: [...picks].map((pick, i) => ({
      judge: judge(['Ann', 'Bob', 'Cy'][i] ?? 'Dee'),
      winner: pick === 'x' ? null : (pick as Corner),
    })),
    ai,
    ...overrides,
  };
}

const of = (rounds: JudgedRound[], name: string) => {
  const found = tally(rounds).find((t) => t.judge.name === name);
  if (!found) throw new Error(`no tally for ${name}`);
  return found;
};

describe('tally', () => {
  it('counts the fights and the rounds of each judge', () => {
    const rounds = [
      aRound('aab', 'a', { fightId: 'one', round: 1 }),
      aRound('aab', 'a', { fightId: 'one', round: 2 }),
      aRound('bb', 'b', { fightId: 'two' }),
    ];

    expect(of(rounds, 'Ann')).toMatchObject({ fights: 2, rounds: 3 });
    expect(of(rounds, 'Cy')).toMatchObject({ fights: 1, rounds: 2 });
  });

  it('compares a judge with each other judge of the same round', () => {
    const rounds = [aRound('aab', null), aRound('bbb', null)];

    expect(of(rounds, 'Ann').peers).toEqual({ same: 3, total: 4 });
    expect(of(rounds, 'Cy').peers).toEqual({ same: 2, total: 4 });
  });

  it('compares a judge with our AI judge only on the rounds it scored', () => {
    const rounds = [aRound('aab', 'a'), aRound('aab', 'b'), aRound('aab', null)];

    expect(of(rounds, 'Ann').ai).toEqual({ same: 1, total: 2 });
    expect(of(rounds, 'Cy').ai).toEqual({ same: 1, total: 2 });
  });

  it('counts the rounds where the other two agreed and the judge picked someone else', () => {
    const rounds = [
      aRound('aab', null),
      aRound('aaa', null),
      aRound('abx', null),
      aRound('ab', null),
    ];

    expect(of(rounds, 'Cy').alone).toEqual({ same: 1, total: 3 });
    expect(of(rounds, 'Ann').alone).toEqual({ same: 0, total: 3 });
  });

  it('treats an even round as a pick of its own', () => {
    const rounds = [aRound('xxa', 'a')];

    expect(of(rounds, 'Ann').peers).toEqual({ same: 1, total: 2 });
    expect(of(rounds, 'Ann').ai).toEqual({ same: 0, total: 1 });
  });

  it('keeps the first and the last day a judge scored', () => {
    const rounds = [
      aRound('a', null, { date: '2020-02-01' }),
      aRound('a', null, { date: '2012-07-07' }),
      aRound('a', null, { date: '2026-12-12' }),
    ];

    expect(of(rounds, 'Ann')).toMatchObject({ first: '2012-07-07', last: '2026-12-12' });
  });

  it('lists who scored the most fights first, then by name', () => {
    const rounds = [aRound('aab', null), aRound('aa', null)];

    expect(tally(rounds).map((t) => t.judge.name)).toEqual(['Ann', 'Bob', 'Cy']);
  });
});

describe('field', () => {
  it('adds up every judge', () => {
    const rounds = [aRound('aab', 'a'), aRound('bbb', 'a')];

    expect(field(tally(rounds))).toEqual({
      peers: { same: 8, total: 12 },
      ai: { same: 2, total: 6 },
      alone: { same: 1, total: 6 },
    });
  });
});

describe('percent', () => {
  it('rounds to one decimal place', () => {
    expect(percent({ same: 2, total: 3 })).toBe(66.7);
  });

  it('is null when there is nothing to compare', () => {
    expect(percent({ same: 0, total: 0 })).toBeNull();
  });
});

describe('side', () => {
  it('says whether a card had the winner, the loser or a draw', () => {
    expect(side('b', { a: 28, b: 29 })).toBe('winner');
    expect(side('b', { a: 29, b: 28 })).toBe('loser');
    expect(side('b', { a: 28, b: 28 })).toBe('draw');
  });
});
