import type { Locale } from '@/core/locale';
import { divisionOf, eloPoints, eloSummary, resultOf } from './career';
import type { Corner, FighterRef, FightSummary } from './fight';
import type { AnalysedFight, BoutResult, FighterProfile } from './fighter';
import { isWomens, winChance } from './rating';
import { other } from './scoring';
import { wordsFor } from './words';

/** Two fighters side by side: who our Elo favors, the fights between them and the opponents they share. */
export interface Matchup {
  /** False for a man and a woman: their Elos come from separate pools, so neither number is the better one. */
  readonly comparable: boolean;
  /** Whole percentages that add up to 100. Null when either has no Elo or they could never meet. */
  readonly chance: Readonly<Record<Corner, number>> | null;
  /** The Elo the chance comes from: today's for an active fighter, the last that counted for the others. */
  readonly elo: Readonly<Record<Corner, number | null>>;
  /** What the reader should know before trusting the chance. */
  readonly caveats: readonly string[];
  /** Newest first. */
  readonly meetings: readonly FightSummary[];
  readonly shared: readonly SharedOpponent[];
}

export interface SharedOpponent {
  readonly opponent: FighterRef;
  /** Results against that opponent, newest first. */
  readonly results: Readonly<Record<Corner, readonly BoutResult[]>>;
}

const SEPARATOR = '-vs-';
const FEW_NIGHTS = 3;
/** The points of chance between the two under which our Elo doesn't pick one. */
const CLOSE = 6;

/** One address per pair, whoever comes first. */
export const pairSlug = (a: string, b: string) => [a, b].sort().join(SEPARATOR);

export function parsePair(slug: string): readonly [string, string] | null {
  const [a, b, ...rest] = slug.split(SEPARATOR);
  return a && b && a !== b && rest.length === 0 ? [a, b] : null;
}

export const currentElo = (fighter: Pick<FighterProfile, 'rating' | 'fights'>) =>
  fighter.rating && (eloSummary(fighter.rating, eloPoints(fighter.fights))?.elo ?? null);

export const divisionNow = ({ rating, fights }: Pick<FighterProfile, 'rating' | 'fights'>) =>
  rating?.division ?? divisionOf(fights);

export function matchup(a: FighterProfile, b: FighterProfile, locale: Locale): Matchup {
  const w = wordsFor(locale).matchup.caveats;
  const [eloA, eloB] = [currentElo(a), currentElo(b)];
  const [divisionA, divisionB] = [divisionNow(a), divisionNow(b)];
  const couldMeet = isWomens(divisionA ?? '') === isWomens(divisionB ?? '');
  const base = {
    elo: { a: eloA, b: eloB },
    meetings: meetings(a, b),
    shared: sharedOpponents(a, b),
  };
  if (!couldMeet)
    return {
      ...base,
      comparable: false,
      chance: null,
      caveats: [w.menAndWomen],
    };
  if (eloA === null || eloB === null)
    return {
      ...base,
      comparable: true,
      chance: null,
      caveats: [w.unrated],
    };
  const share = Math.round(100 * winChance(eloA, eloB));
  const caveats = [
    divisionA !== divisionB && w.weights,
    ...[a, b].map((f) => !f.rating?.active && w.inactive(f.name)),
    ...[a, b].map(
      (f) => f.rating?.active && eloPoints(f.fights).length < FEW_NIGHTS && w.newcomer(f.name),
    ),
  ].filter((text) => typeof text === 'string');
  return { ...base, comparable: true, chance: { a: share, b: 100 - share }, caveats };
}

const opponentOf = ({ fight, corner }: AnalysedFight) => fight.fighters[other(corner)];

function meetings(a: FighterProfile, b: FighterProfile): FightSummary[] {
  return a.fights.filter((f) => opponentOf(f).slug === b.slug).map((f) => f.fight);
}

function sharedOpponents(a: FighterProfile, b: FighterProfile): SharedOpponent[] {
  const against = (fighter: FighterProfile, slug: string) =>
    fighter.fights.filter((f) => opponentOf(f).slug === slug).map(resultOf);
  const opponents = new Map(a.fights.map((f) => [opponentOf(f).slug, opponentOf(f)]));
  return [...opponents.values()].flatMap((opponent) => {
    const results = { a: against(a, opponent.slug), b: against(b, opponent.slug) };
    return results.b.length > 0 ? [{ opponent, results }] : [];
  });
}

/** Says who our Elo favors and by how much, never who will win. */
export function matchupHeadline(
  chance: Matchup['chance'],
  names: Readonly<Record<Corner, string>>,
  locale: Locale,
): string {
  const w = wordsFor(locale).matchup.headline;
  if (!chance) return w.sideBySide(names.a, names.b);
  if (Math.abs(chance.a - chance.b) <= CLOSE) return w.tooClose;
  const [favorite, share] = chance.a > chance.b ? [names.a, chance.a] : [names.b, chance.b];
  return share >= 65 ? w.clearFavorite(favorite) : w.edge(favorite);
}

/** What the chance means, in fights out of a hundred: never who will win. */
export function chanceLine(
  elo: Readonly<Record<Corner, number>>,
  chance: NonNullable<Matchup['chance']>,
  names: Readonly<Record<Corner, string>>,
  locale: Locale,
): string {
  const w = wordsFor(locale).matchup;
  const apart = Math.abs(elo.a - elo.b);
  if (apart === 0) return w.sameElo;
  const share = Math.max(chance.a, chance.b);
  return w.chance({
    ahead: elo.a > elo.b ? names.a : names.b,
    apart,
    share,
    coinFlip: 2 * share - 100 <= CLOSE,
  });
}
