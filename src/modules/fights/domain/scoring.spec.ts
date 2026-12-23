import { describe, expect, it } from 'vitest';
import { aCard, aFight, aRound } from '../testing/in-memory-fight-repository';
import { decidingRound, disputedRounds, leader, roundVotes, roundWinner, total } from './scoring';

describe('totals', () => {
  it('adds up the rounds and names the leader', () => {
    expect(total(aCard('One', 'abb'))).toEqual({ a: 28, b: 29 });
    expect(leader({ a: 28, b: 29 })).toBe('b');
    expect(leader({ a: 28, b: 28 })).toBeNull();
  });
});

describe('roundWinner', () => {
  it('gives the deducted point back before deciding who won the round', () => {
    const deductions = [{ corner: 'a', round: 2, points: 1 }] as const;
    expect(roundWinner({ a: 9, b: 9 }, 2, deductions)).toBe('a');
    expect(roundWinner({ a: 9, b: 9 }, 1, deductions)).toBeNull();
    expect(roundWinner({ a: 8, b: 10 }, 2, deductions)).toBe('b');
  });
});

describe('disputed rounds', () => {
  it('finds the round that split the judges', () => {
    const fight = aFight();
    expect(roundVotes(fight, 3)).toEqual({ a: 1, b: 2, even: 0 });
    expect(disputedRounds(fight)).toEqual([3]);
    expect(decidingRound(fight)).toBe(3);
  });

  it('names no deciding round when judges split on several, or when nobody saw it the other way', () => {
    const messy = aFight({
      scorecards: [aCard('One', 'abb'), aCard('Two', 'bab'), aCard('Three', 'aba')],
    });
    expect(disputedRounds(messy)).toEqual([1, 2, 3]);
    expect(decidingRound(messy)).toBeNull();
    expect(decidingRound(aFight({ method: 'decision_unanimous' }))).toBeNull();
  });

  it('ignores rounds without official scores', () => {
    expect(disputedRounds(aFight({ scorecards: [], rounds: [aRound(1, 'a')] }))).toEqual([]);
  });
});
