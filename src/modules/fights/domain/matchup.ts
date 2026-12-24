import { divisionOf, eloPoints, eloSummary, resultOf } from './career';
import type { Corner, FighterRef, FightSummary } from './fight';
import type { AnalysedFight, BoutResult, FighterProfile } from './fighter';
import { isWomens, winChance } from './rating';
import { other } from './scoring';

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

export function matchup(a: FighterProfile, b: FighterProfile): Matchup {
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
      caveats: ["Men and women never meet in the UFC, so our Elo can't compare them."],
    };
  if (eloA === null || eloB === null)
    return {
      ...base,
      comparable: true,
      chance: null,
      caveats: ['Our Elo needs a rated fight from both, so there is no chance to show.'],
    };
  const share = Math.round(100 * winChance(eloA, eloB));
  const caveats = [
    divisionA !== divisionB &&
      'They fight at different weights, and our Elo knows nothing about size.',
    ...[a, b].map(
      (f) =>
        !f.rating?.active &&
        `${f.name} isn't active in the UFC, so this uses the Elo after the last fight that counted.`,
    ),
    ...[a, b].map(
      (f) =>
        f.rating?.active &&
        eloPoints(f.fights).length < FEW_NIGHTS &&
        `${f.name} is new to our ranking, so the number can still move a lot.`,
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
): string {
  if (!chance) return `${names.a} and ${names.b}, side by side`;
  if (Math.abs(chance.a - chance.b) <= CLOSE) return "Our Elo can't split them";
  const [favorite, share] = chance.a > chance.b ? [names.a, chance.a] : [names.b, chance.b];
  return share >= 65 ? `${favorite} is the clear favorite` : `${favorite} has the edge`;
}

/** What the chance means, in fights out of a hundred: never who will win. */
export function chanceLine(
  elo: Readonly<Record<Corner, number>>,
  chance: NonNullable<Matchup['chance']>,
  names: Readonly<Record<Corner, string>>,
): string {
  const apart = Math.abs(elo.a - elo.b);
  if (apart === 0) return 'They have the same Elo, so each gets an even chance.';
  const share = Math.max(chance.a, chance.b);
  return [
    `${elo.a > elo.b ? names.a : names.b} is ${apart} Elo ${apart === 1 ? 'point' : 'points'} ahead.`,
    `Out of 100 fights between fighters this far apart, our Elo expects the one ahead to win about ${share}.`,
    ...(2 * share - 100 <= CLOSE ? ['That is close to a coin flip.'] : []),
  ].join(' ');
}
