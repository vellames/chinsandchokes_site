import type { Corner, Deduction, Fight, FightMethod, ScorePair, Scorecard } from './fight';

export const other = (corner: Corner): Corner => (corner === 'a' ? 'b' : 'a');

export function isDecision(method: FightMethod): boolean {
  return method.startsWith('decision_');
}

/** Went to the scorecards: a decision or a draw. */
export function wentToCards(method: FightMethod): boolean {
  return isDecision(method) || method === 'draw';
}

export function total(card: Pick<Scorecard, 'rounds'>): ScorePair {
  return {
    a: card.rounds.reduce((sum, r) => sum + r.a, 0),
    b: card.rounds.reduce((sum, r) => sum + r.b, 0),
  };
}

export function leader(score: ScorePair): Corner | null {
  if (score.a === score.b) return null;
  return score.a > score.b ? 'a' : 'b';
}

/** Who a judge thought won the round, before the referee's point deductions. */
export function roundWinner(
  score: ScorePair,
  round: number,
  deductions: readonly Deduction[],
): Corner | null {
  const back = (corner: Corner) =>
    deductions
      .filter((d) => d.round === round && d.corner === corner)
      .reduce((sum, d) => sum + d.points, 0);
  return leader({ a: score.a + back('a'), b: score.b + back('b') });
}

/** How many judges gave the round to each corner. */
export function roundVotes(fight: Pick<Fight, 'scorecards' | 'deductions'>, round: number) {
  const votes = { a: 0, b: 0, even: 0 };
  for (const card of fight.scorecards) {
    const score = card.rounds[round - 1];
    if (score) votes[roundWinner(score, round, fight.deductions) ?? 'even'] += 1;
  }
  return votes;
}

/** Rounds where the judges did not all agree on the winner. */
export function disputedRounds(
  fight: Pick<Fight, 'scorecards' | 'deductions' | 'rounds'>,
): number[] {
  return fight.rounds
    .map((r) => r.number)
    .filter((n) => {
      const votes = roundVotes(fight, n);
      return [votes.a, votes.b, votes.even].filter((v) => v > 0).length > 1;
    });
}

/**
 * The round a split decision came down to: the only one the judges disagreed on. Null when they
 * disagreed on more than one, because then no single round explains the result.
 */
export function decidingRound(
  fight: Pick<Fight, 'method' | 'scorecards' | 'deductions' | 'rounds'>,
): number | null {
  if (fight.method !== 'decision_split') return null;
  const disputed = disputedRounds(fight);
  return disputed.length === 1 ? (disputed[0] ?? null) : null;
}
