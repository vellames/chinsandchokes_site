import type { Locale } from '@/core/locale';
import { divisionName } from './division';
import type { Corner, FighterRef } from './fight';
import { wordsFor } from './words';

/** Our Elo right before and right after a fight night, knowing only what had happened by then. */
export interface RatingChange {
  readonly before: number;
  readonly after: number;
}

export interface EloSide extends RatingChange {
  /** 1 for the first fight night that counted, then 2, 3... */
  readonly number: number;
}

export interface FightElo {
  /** Null for a corner whose night is booked on a later fight of the same tournament. */
  readonly sides: Readonly<Record<Corner, EloSide | null>>;
  /** Null when either fighter had several fights that night: the change can't be pinned on this one. */
  readonly why: {
    /** How much the result counted, 0 to 100 (the most any result can). */
    readonly weight: number;
    /** For a finish: whether the winner was ahead on the stats. Null when we can't tell. */
    readonly winnerAhead: boolean | null;
    /** A clear win put the winner ahead of a fighter who had the higher Elo before the fight. */
    readonly passed: boolean;
  } | null;
}

/** A place in the UFC's own ranking. */
export interface OfficialRank {
  readonly division: string;
  /** 0 is the champion. */
  readonly rank: number;
  /** Day the UFC published it. */
  readonly asOf: string;
}

export interface FighterRating {
  readonly elo: number;
  /** Last fight day the calculation includes, "2026-12-12". */
  readonly asOf: string;
  /** Fought in the UFC in the last 18 months, didn't leave and didn't retire. */
  readonly active: boolean;
  /** Only when the retirement was confirmed; false says nothing about older careers. */
  readonly retired: boolean;
  readonly division: string | null;
  readonly divisionRank: number | null;
  readonly poundForPoundRank: number | null;
}

export interface RankedFighter {
  readonly fighter: FighterRef;
  readonly elo: number;
  readonly division: string;
  readonly divisionRank: number;
  readonly poundForPoundRank: number;
  readonly lastFight: { readonly date: string; readonly change: RatingChange } | null;
  readonly official: readonly OfficialRank[];
}

export interface RankingTable {
  readonly slug: string;
  readonly name: string;
  readonly fighters: readonly RankedFighter[];
}

/** The best number a fighter ever had right after a fight. */
export interface EloPeak {
  readonly fighter: FighterRef;
  readonly elo: number;
  readonly date: string;
  readonly eventName: string;
}

export interface Rankings {
  readonly asOf: string;
  /** Day of the UFC ranking shown next to ours; null when there is none. */
  readonly officialAsOf: string | null;
  readonly poundForPound: readonly RankingTable[];
  readonly divisions: readonly RankingTable[];
}

/** Lightest to heaviest, men first. */
export const DIVISIONS = [
  'Flyweight',
  'Bantamweight',
  'Featherweight',
  'Lightweight',
  'Welterweight',
  'Middleweight',
  'Light Heavyweight',
  'Heavyweight',
  "Women's Strawweight",
  "Women's Flyweight",
  "Women's Bantamweight",
  "Women's Featherweight",
];

export const isWomens = (division: string) => division.startsWith("Women's ");
export const divisionSlug = (division: string) =>
  division.toLowerCase().replace(/'/g, '').replace(/ /g, '-');

/** The pound for pound lists stop here: comparing number 200 with number 201 across divisions says nothing. */
export const POUND_FOR_POUND_SIZE = 50;

/** Every list from the ranked fighters of all divisions, in any order. */
export function toRankings(fighters: readonly RankedFighter[], asOf: string): Rankings {
  const pound = (women: boolean) =>
    fighters
      .filter((f) => isWomens(f.division) === women && f.poundForPoundRank <= POUND_FOR_POUND_SIZE)
      .sort((x, y) => x.poundForPoundRank - y.poundForPoundRank);
  const order = (division: string) => DIVISIONS.indexOf(division) + 1 || DIVISIONS.length + 1;
  const names = [...new Set(fighters.map((f) => f.division))].sort(
    (x, y) => order(x) - order(y) || x.localeCompare(y),
  );
  return {
    asOf,
    officialAsOf: fighters.find((f) => f.official.length > 0)?.official[0]?.asOf ?? null,
    poundForPound: [
      { slug: 'pound-for-pound', name: "Men's pound for pound", fighters: pound(false) },
      { slug: 'womens-pound-for-pound', name: "Women's pound for pound", fighters: pound(true) },
    ].filter((table) => table.fighters.length > 0),
    divisions: names.map((name) => ({
      slug: divisionSlug(name),
      name,
      fighters: fighters
        .filter((f) => f.division === name)
        .sort((x, y) => x.divisionRank - y.divisionRank),
    })),
  };
}

/**
 * Chance of beating the other fighter, 0 to 1. Chess uses 400 points for ten wins per loss, but in our Elo such favorites win far less.
 * 725 is what fits the fights of 2012 to 2020, and it held on the ones since: see referee_model/src/site_ranking/chance_scale.py.
 */
export const winChance = (mine: number, theirs: number) => 1 / (1 + 10 ** ((theirs - mine) / 725));

/** The fighters ranked closest to this one in the division, the one above first. Null when the fighter isn't ranked. */
export function rivals(
  rankings: Pick<Rankings, 'divisions'> | null,
  slug: string,
  count: number,
): { table: RankingTable; around: RankedFighter[] } | null {
  for (const table of rankings?.divisions ?? []) {
    const place = table.fighters.findIndex((f) => f.fighter.slug === slug);
    if (place < 0) continue;
    const around = table.fighters
      .map((fighter, i) => ({ fighter, distance: Math.abs(i - place) }))
      .filter(({ distance }) => distance > 0)
      .sort((x, y) => x.distance - y.distance)
      .slice(0, count);
    return { table, around: around.map(({ fighter }) => fighter) };
  }
  return null;
}

/** How far a division's No. 1 is from its No. 2. */
export interface DivisionLead {
  readonly table: RankingTable;
  readonly first: RankedFighter;
  readonly second: RankedFighter;
  readonly lead: number;
}

/** The gap at the top of each division with at least two ranked fighters, widest first. */
export function leads(rankings: Pick<Rankings, 'divisions'> | null): DivisionLead[] {
  return (rankings?.divisions ?? [])
    .flatMap((table) => {
      const [first, second] = table.fighters;
      return first && second ? [{ table, first, second, lead: first.elo - second.elo }] : [];
    })
    .sort((x, y) => y.lead - x.lead);
}

/** Every ranked fighter once, for the suggestions of the search boxes. */
export const rankedNames = (rankings: Pick<Rankings, 'divisions'> | null): string[] =>
  [
    ...new Set(rankings?.divisions.flatMap((table) => table.fighters.map((f) => f.fighter.name))),
  ].sort((x, y) => x.localeCompare(y));

/** "+45", "−112", "0". */
export function signed(change: number): string {
  return change > 0 ? `+${change}` : change < 0 ? `−${-change}` : '0';
}

export const difference = ({ before, after }: RatingChange) => after - before;

export const isChampion = (official: readonly OfficialRank[]) => official.some((o) => o.rank === 0);

/** The UFC's ranking as a fact about a fighter: "Champion" or "No. 2", and where. Also names any other division the UFC ranks them in. */
export function officialFact(
  official: readonly OfficialRank[],
  division: string | null,
  locale: Locale,
): { value: string; label: string } {
  const w = wordsFor(locale).rating.official;
  const main = mainPlace(official, division);
  if (!main) return { value: w.notRanked, label: w.notRankedLabel };
  return {
    value: main.rank === 0 ? w.champion : w.place(main.rank),
    label: w.label({
      division: main.division === division ? null : divisionName(main.division, locale),
      others: official
        .filter((o) => o !== main)
        .map((o) => ({ rank: o.rank, division: divisionName(o.division, locale) })),
    }),
  };
}

/** The place in our division for the fighter, or the best one elsewhere. */
const mainPlace = (official: readonly OfficialRank[], division: string | null) =>
  official.find((o) => o.division === division) ?? [...official].sort((x, y) => x.rank - y.rank)[0];

/** "UFC champion", "UFC No. 2", "UFC No. 1 at Light Heavyweight", or null outside the UFC's top 15. `division` is ours. */
export function officialLine(
  official: readonly OfficialRank[],
  division: string | null,
  locale: Locale,
): string | null {
  const place = mainPlace(official, division);
  if (!place) return null;
  return wordsFor(locale).rating.officialLine({
    rank: place.rank,
    division: place.division === division ? null : divisionName(place.division, locale),
  });
}

/** The same place for a row that already says "UFC": "Champion", "No. 2", or null outside the UFC's top 15. */
export function officialPlace(
  official: readonly OfficialRank[],
  division: string | null,
  locale: Locale,
): string | null {
  const place = mainPlace(official, division);
  if (!place) return null;
  return wordsFor(locale).rating.officialPlace({
    rank: place.rank,
    division: place.division === division ? null : divisionName(place.division, locale),
  });
}

/** One rated night of a fighter: the Elo going in and coming out. */
export interface EloStep {
  readonly slug: string;
  readonly before: number;
  readonly after: number;
}

/** A fighter's Elo over a stretch of time, oldest first, by slug. */
export type EloTrails = Readonly<Record<string, readonly number[]>>;

/** Joins each fighter's steps, oldest first, into one line that starts at the Elo before the first of them. */
export function toTrails(steps: readonly EloStep[]): EloTrails {
  const trails: Record<string, number[]> = {};
  for (const { slug, before, after } of steps) (trails[slug] ??= [before]).push(after);
  return trails;
}
