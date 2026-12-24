import type { Locale } from '@/core/locale';
import type { Corner, Fight, FightSummary } from './fight';
import type { EloSummary } from './career';
import type { FighterRef } from './fight';
import type { EloPeak } from './rating';
import { leader, other, roundVotes, total } from './scoring';
import { names, roundText } from './story';
import { wordsFor } from './words';

/** The home page writes its own headlines after every import, so each one has to hold for any result. */

const gain = (fight: FightSummary, corner: Corner) => {
  const side = fight.elo?.sides[corner];
  return side ? side.after - side.before : 0;
};

/** The winner went into the fight with the lower Elo and left with the higher one. */
function passed({ elo, winner }: FightSummary): boolean {
  const mine = winner && elo?.sides[winner];
  const theirs = winner && elo?.sides[other(winner)];
  return Boolean(mine && theirs && mine.before < theirs.before && mine.after > theirs.after);
}

/** "Diego Lopes just passed Charles Oliveira" from the highest such fight on the card, or the biggest climb of the night. */
export function eventHeadline(fights: readonly FightSummary[], locale: Locale): string | null {
  const wins = fights
    .flatMap((fight) =>
      fight.winner ? [{ fight, winner: fight.winner, points: gain(fight, fight.winner) }] : [],
    )
    .filter((w) => w.points > 0);
  const passes = wins
    .filter((w) => passed(w.fight))
    .sort((x, y) => x.fight.position - y.fight.position);
  const best = passes[0] ?? wins.sort((x, y) => y.points - x.points)[0];
  if (!best) return null;
  const { fight, winner, points } = best;
  const w = wordsFor(locale).headlines;
  const name = fight.fighters[winner].name;
  return passed(fight)
    ? w.passed(name, fight.fighters[other(winner)].name)
    : w.gained(name, points);
}

/** Someone whose Elo moved on a card. */
export interface Mover {
  readonly fighter: FighterRef;
  readonly fight: FightSummary;
  readonly change: number;
  readonly after: number;
}

/** Who gained and who lost the most points on a card, biggest move first, at most `count` each. */
export function movers(
  fights: readonly FightSummary[],
  count: number,
): { climbs: Mover[]; drops: Mover[] } {
  const all = fights.flatMap((fight) =>
    (['a', 'b'] as const).flatMap((corner): Mover[] => {
      const side = fight.elo?.sides[corner];
      return side
        ? [
            {
              fighter: fight.fighters[corner],
              fight,
              change: gain(fight, corner),
              after: side.after,
            },
          ]
        : [];
    }),
  );
  return {
    climbs: all
      .filter((m) => m.change > 0)
      .sort((x, y) => y.change - x.change)
      .slice(0, count),
    drops: all
      .filter((m) => m.change < 0)
      .sort((x, y) => x.change - y.change)
      .slice(0, count),
  };
}

/** Next to today's number of a leader. `peak` is the best number right after a fight. */
export function formLine(elo: number, peak: number, locale: Locale): string {
  const w = wordsFor(locale).headlines;
  const below = peak - elo;
  return below <= 0 ? w.atBest : w.belowBest(below);
}

/** Of a list of peaks, best first: the two in a row that are hardest to tell apart. */
export function closestPeaks(peaks: readonly EloPeak[]): [EloPeak, EloPeak] | null {
  let best: [EloPeak, EloPeak] | null = null;
  peaks.forEach((peak, i) => {
    const next = peaks[i + 1];
    if (next && (!best || peak.elo - next.elo < best[0].elo - best[1].elo)) best = [peak, next];
  });
  return best;
}

/** "All three judges had Yan. Our AI judge had Dvalishvili." Only for fights where it saw a different winner. */
export function disagreementHeadline(fight: Fight, locale: Locale): string | null {
  const ours = fight.ai && leader(fight.ai);
  if (!ours || !fight.winner || ours === fight.winner) return null;
  const n = names(fight.fighters);
  return wordsFor(locale).headlines.disagreement({
    votes: fight.scorecards.filter((card) => leader(total(card)) === fight.winner).length,
    cards: fight.scorecards.length,
    winner: n[fight.winner],
    ours: n[ours],
  });
}

/** Under this many percent our AI judge was close to a coin flip. */
const BARELY_SURE = 60;

/** Which rounds our AI judge gave to someone else than most of the judges, and the numbers when it was a single one. */
export function disagreementText(fight: Fight, locale: Locale): string | null {
  const w = wordsFor(locale).headlines;
  const n = names(fight.fighters);
  const different = fight.rounds.filter((round) => {
    const votes = roundVotes(fight, round.number);
    return round.ai?.winner && votes[other(round.ai.winner)] > votes[round.ai.winner];
  });
  const [round] = different;
  if (!round?.ai?.winner) return null;
  if (different.length > 1) return w.differentRounds(different.map((r) => r.number));
  const sure = Math.round(100 * round.ai.confidence);
  return w.differentRound({
    round: round.number,
    story: roundText(fight, round, locale),
    name: n[round.ai.winner],
    sure,
    barely: sure < BARELY_SURE,
  });
}

/** Over the career chart. `when` formats a day, like "Oct 24, 2026". */
export function careerHeadline(
  { elo, peak, peakDate }: EloSummary,
  active: boolean,
  when: (day: string) => string,
  locale: Locale,
): string {
  const w = wordsFor(locale).headlines.career;
  if (!peakDate || elo === peak) return w.atPeak(active);
  return active ? w.belowPeak(peak - elo, when(peakDate)) : w.peak(peak, when(peakDate));
}
