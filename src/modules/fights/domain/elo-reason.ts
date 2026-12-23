import type { Corner, FightSummary } from './fight';
import { winChance } from './rating';
import { isDecision, other } from './scoring';
import { names } from './story';

/**
 * Why a fight moved a fighter's Elo. The number moves by how surprising the result was and by how much
 * that kind of result counts, so the text says exactly those two things, from the numbers the ranking used.
 */
export interface EloReason {
  /** Chance of winning by our Elo right before the fight, 0 to 1. */
  readonly chance: number;
  /** How much the result counted, 0 to 100. */
  readonly weight: number;
  readonly sentences: readonly string[];
}

const EARLY_NIGHTS = 3;

export function eloReason(fight: FightSummary, corner: Corner): EloReason | null {
  const mine = fight.elo?.sides[corner];
  const theirs = fight.elo?.sides[other(corner)];
  const why = fight.elo?.why;
  if (!mine || !theirs || !why) return null;
  const short = names(fight.fighters);
  const [me, them] = [short[corner], short[other(corner)]];
  const chance = winChance(mine.before, theirs.before);
  const change = mine.after - mine.before;
  const sentences = [surprise(fight, corner, chance, me), counted(fight, why, short)];
  if (why.passed) {
    const because = isDecision(fight.method)
      ? 'The judges were unanimous, so'
      : 'The win was clear, so';
    sentences.push(
      `${because} ${me} also ${fight.winner === corner ? 'moved ahead of' : 'dropped behind'} ${them}.`,
    );
  }
  if (mine.number <= EARLY_NIGHTS && change !== 0)
    sentences.push(`${me} was new to our ranking, and early fights move the number more.`);
  if (otherWay(fight, corner, chance, change)) {
    sentences.push(
      'The number also reacts to other results from that night, and this time they outweighed the fight itself.',
    );
  }
  return { chance, weight: why.weight, sentences };
}

/** Whether the number moved against what the fight alone should have done. */
function otherWay(
  { winner }: FightSummary,
  corner: Corner,
  chance: number,
  change: number,
): boolean {
  if (winner) return winner === corner ? change <= 0 : change >= 0;
  return chance > 0.55 ? change >= 0 : chance < 0.45 && change <= 0;
}

function surprise({ winner }: FightSummary, corner: Corner, chance: number, me: string): string {
  if (!winner) {
    if (chance > 0.55) return `Our Elo expected ${me} to win, so a draw costs a little.`;
    if (chance < 0.45) return `Our Elo expected ${me} to lose, so a draw helps a little.`;
    return 'Our Elo had this as an even fight, so a draw changes little.';
  }
  const won = winner === corner;
  if (chance >= 0.65)
    return won
      ? `Our Elo expected ${me} to win, so the win was worth less.`
      : `Our Elo expected ${me} to win, so the loss cost more.`;
  if (chance > 0.55)
    return won
      ? `${me} was the favorite by our Elo, so the win was worth a bit less.`
      : `${me} was the favorite by our Elo, so the loss cost a bit more.`;
  if (chance >= 0.45) return 'Our Elo had this as an even fight.';
  if (chance >= 0.35)
    return won
      ? `${me} was the underdog by our Elo, so the win was worth more.`
      : `${me} was the underdog by our Elo, so the loss cost a bit less.`;
  return won
    ? `Our Elo expected ${me} to lose, so the win was worth a lot more.`
    : `Our Elo expected ${me} to lose, so the loss cost less.`;
}

function counted(
  fight: FightSummary,
  { weight, winnerAhead }: NonNullable<NonNullable<FightSummary['elo']>['why']>,
  short: Readonly<Record<Corner, string>>,
): string {
  if (!fight.winner) return 'A draw barely counts.';
  if (!isDecision(fight.method)) {
    if (winnerAhead === null) return 'A finish counts more than a close decision.';
    if (!winnerAhead)
      return `${short[fight.winner]} was behind on the stats without the finishing sequence, so it counted as a comeback, which is worth less.`;
    if (weight >= 70)
      return `${short[fight.winner]} was ahead on the stats and got the finish, the kind of win that counts the most.`;
    return `${short[fight.winner]} got the finish in a fight that was close on the stats, so it counted less than a one-sided one.`;
  }
  if (weight >= 65) return 'It was a one-sided decision, which counts almost as much as a finish.';
  if (weight >= 35) return 'A decision counts less than a one-sided finish.';
  if (fight.method === 'decision_split')
    return 'The judges were split, and a split decision counts for little.';
  return 'The scorecards were close, and a close decision counts less.';
}
