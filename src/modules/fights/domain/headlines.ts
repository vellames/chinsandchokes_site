import type { Corner, Fight, FightSummary } from './fight';
import type { EloSummary } from './career';
import type { FighterRef } from './fight';
import type { EloPeak } from './rating';
import { leader, other, roundVotes, total } from './scoring';
import { list, names, roundText } from './story';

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
export function eventHeadline(fights: readonly FightSummary[]): string | null {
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
  const name = fight.fighters[winner].name;
  return passed(fight)
    ? `${name} just passed ${fight.fighters[other(winner)].name}`
    : `${name} gained ${points} ${points === 1 ? 'point' : 'points'}`;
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
export function formLine(elo: number, peak: number): string {
  const below = peak - elo;
  return below <= 0
    ? 'At the career best'
    : `${below} ${below === 1 ? 'point' : 'points'} below the career best`;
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
export function disagreementHeadline(fight: Fight): string | null {
  const ours = fight.ai && leader(fight.ai);
  if (!ours || !fight.winner || ours === fight.winner) return null;
  const n = names(fight.fighters);
  const cards = fight.scorecards.length;
  const votes = fight.scorecards.filter((card) => leader(total(card)) === fight.winner).length;
  const word = ['', 'One', 'Two', 'Three'][votes] ?? String(votes);
  const judges =
    votes === 0
      ? 'The judges'
      : votes === cards && cards === 3
        ? 'All three judges'
        : `${word} ${votes === 1 ? 'judge' : 'judges'}`;
  return `${judges} had ${n[fight.winner]}. Our AI judge had ${n[ours]}.`;
}

/** Which rounds our AI judge gave to someone else than most of the judges, and the numbers when it was a single one. */
export function disagreementText(fight: Fight): string | null {
  const n = names(fight.fighters);
  const different = fight.rounds.filter((round) => {
    const votes = roundVotes(fight, round.number);
    return round.ai?.winner && votes[other(round.ai.winner)] > votes[round.ai.winner];
  });
  const [round] = different;
  if (!round?.ai?.winner) return null;
  if (different.length > 1)
    return `It saw rounds ${list(different.map((r) => String(r.number)))} differently from most of the judges.`;
  const sure = Math.round(100 * round.ai.confidence);
  return `Round ${round.number} made the difference. ${roundText(fight, round)} Our AI judge gave it to ${n[round.ai.winner]} and was ${sure < 60 ? 'only ' : ''}${sure}% sure.`;
}

/** Over the career chart. `when` formats a day, like "Oct 24, 2026". */
export function careerHeadline(
  { elo, peak, peakDate }: EloSummary,
  active: boolean,
  when: (day: string) => string,
): string {
  if (!peakDate || elo === peak)
    return active
      ? 'At the highest point of the career'
      : 'Left at the highest point of the career';
  return active
    ? `${peak - elo} ${peak - elo === 1 ? 'point' : 'points'} below the peak of ${when(peakDate)}`
    : `The peak: ${peak}, on ${when(peakDate)}`;
}
