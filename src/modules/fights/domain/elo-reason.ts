import type { Locale } from '@/core/locale';
import type { Corner, FightSummary } from './fight';
import { winChance } from './rating';
import { isDecision, other } from './scoring';
import { names } from './story';
import { type Words, wordsFor } from './words';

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
  /** The sentences in a row, joined the way the language joins them. */
  readonly text: string;
}

const EARLY_NIGHTS = 3;

export function eloReason(fight: FightSummary, corner: Corner, locale: Locale): EloReason | null {
  const mine = fight.elo?.sides[corner];
  const theirs = fight.elo?.sides[other(corner)];
  const why = fight.elo?.why;
  if (!mine || !theirs || !why) return null;
  const w = wordsFor(locale).eloReason;
  const short = names(fight.fighters);
  const [me, them] = [short[corner], short[other(corner)]];
  const chance = winChance(mine.before, theirs.before);
  const change = mine.after - mine.before;
  const sentences = [surprise(fight, corner, chance, me, w), counted(fight, why, short, w)];
  if (why.passed) {
    sentences.push(
      w.passed({ decision: isDecision(fight.method), me, them, won: fight.winner === corner }),
    );
  }
  if (mine.number <= EARLY_NIGHTS && change !== 0) sentences.push(w.newToRanking(me));
  if (otherWay(fight, corner, chance, change)) sentences.push(w.otherResults);
  return {
    chance,
    weight: why.weight,
    sentences,
    text: wordsFor(locale).text.sentences(sentences),
  };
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

function surprise(
  { winner }: FightSummary,
  corner: Corner,
  chance: number,
  me: string,
  w: Words['eloReason'],
): string {
  if (!winner) {
    if (chance > 0.55) return w.draw.favorite(me);
    if (chance < 0.45) return w.draw.underdog(me);
    return w.draw.even;
  }
  const result = winner === corner ? 'won' : 'lost';
  if (chance >= 0.65) return w.clearFavorite[result](me);
  if (chance > 0.55) return w.favorite[result](me);
  if (chance >= 0.45) return w.even;
  if (chance >= 0.35) return w.underdog[result](me);
  return w.clearUnderdog[result](me);
}

function counted(
  fight: FightSummary,
  { weight, winnerAhead }: NonNullable<NonNullable<FightSummary['elo']>['why']>,
  short: Readonly<Record<Corner, string>>,
  { counted: w }: Words['eloReason'],
): string {
  if (!fight.winner) return w.draw;
  if (!isDecision(fight.method)) {
    if (winnerAhead === null) return w.finish;
    if (!winnerAhead) return w.comeback(short[fight.winner]);
    if (weight >= 70) return w.clearFinish(short[fight.winner]);
    return w.closeFinish(short[fight.winner]);
  }
  if (weight >= 65) return w.oneSidedDecision;
  if (weight >= 35) return w.decision;
  if (fight.method === 'decision_split') return w.splitDecision;
  return w.closeDecision;
}
