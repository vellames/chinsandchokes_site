import type { Corner, FightMethod } from './fight';
import type { Share } from './judge';
import { DIVISIONS, winChance } from './rating';
import { other, wentToCards } from './scoring';

/** A finished fight in short: when, where on the scale, how it ended and what our Elo said before. */
export interface Outcome {
  /** Day of the event, `YYYY-MM-DD`. */
  readonly date: string;
  readonly weightClass: string;
  readonly method: FightMethod;
  readonly winner: Corner | null;
  /** Each corner's Elo right before the fight, and which rated night it was. Null when the fight wasn't rated. */
  readonly elo: Readonly<
    Record<Corner, { readonly before: number; readonly number: number }>
  > | null;
}

/** How the fights of one year or one division ended. What is left over ended by disqualification. */
export interface Endings {
  readonly label: string;
  /** Every fight with a result: no contests are left out. */
  readonly fights: number;
  readonly knockouts: number;
  readonly submissions: number;
  /** Went to the judges: decisions and draws. */
  readonly decisions: number;
}

/** The fights where our Elo gave the favorite a chance between `from` and `to` percent. */
export interface Band {
  readonly from: number;
  readonly to: number;
  readonly fights: number;
  /** The average chance it gave the favorite, 0 to 1. */
  readonly said: number;
  /** How many of those the favorite won. */
  readonly won: number;
}

function endingsBy(outcomes: readonly Outcome[], label: (outcome: Outcome) => string): Endings[] {
  const groups = new Map<string, { -readonly [K in keyof Endings]: Endings[K] }>();
  for (const outcome of outcomes) {
    if (outcome.method === 'no_contest') continue;
    const key = label(outcome);
    const group = groups.get(key) ?? {
      label: key,
      fights: 0,
      knockouts: 0,
      submissions: 0,
      decisions: 0,
    };
    groups.set(key, group);
    group.fights += 1;
    if (outcome.method === 'ko_tko') group.knockouts += 1;
    if (outcome.method === 'submission') group.submissions += 1;
    if (wentToCards(outcome.method)) group.decisions += 1;
  }
  return [...groups.values()];
}

/** One entry per year with a fight, oldest first. */
export function endingsByYear(outcomes: readonly Outcome[]): Endings[] {
  return endingsBy(outcomes, (o) => o.date.slice(0, 4)).sort((x, y) =>
    x.label.localeCompare(y.label),
  );
}

/** The divisions of the rankings with at least `enough` fights, lightest first, men first. */
export function endingsByDivision(outcomes: readonly Outcome[], enough: number): Endings[] {
  return endingsBy(outcomes, (o) => o.weightClass)
    .filter((e) => DIVISIONS.includes(e.label) && e.fights >= enough)
    .sort((x, y) => DIVISIONS.indexOf(x.label) - DIVISIONS.indexOf(y.label));
}

/** Where each band of chances starts, in percent. The last one goes up to 100. */
const BANDS = [50, 55, 60, 65, 70, 75];

/**
 * How often the fighter our Elo favored won, by the chance it gave. Only fights with a winner, between fighters who
 * both had more than `nights` rated nights behind them: before that a number says little.
 */
export function calibration(
  outcomes: readonly Outcome[],
  nights: number,
): { bands: Band[]; favorites: Share } {
  const bands = BANDS.map((from, i) => ({
    from,
    to: BANDS[i + 1] ?? 100,
    fights: 0,
    sum: 0,
    won: 0,
  }));
  for (const { winner, elo } of outcomes) {
    if (!winner || !elo || elo.a.before === elo.b.before) continue;
    if (elo.a.number <= nights || elo.b.number <= nights) continue;
    const favorite: Corner = elo.a.before > elo.b.before ? 'a' : 'b';
    const chance = winChance(elo[favorite].before, elo[other(favorite)].before);
    const band = bands.findLast((b) => 100 * chance >= b.from);
    if (!band) continue;
    band.fights += 1;
    band.sum += chance;
    band.won += winner === favorite ? 1 : 0;
  }
  const filled = bands.filter((b) => b.fights > 0);
  return {
    bands: filled.map(({ sum, ...band }) => ({ ...band, said: sum / band.fights })),
    favorites: {
      same: filled.reduce((total, b) => total + b.won, 0),
      total: filled.reduce((total, b) => total + b.fights, 0),
    },
  };
}
