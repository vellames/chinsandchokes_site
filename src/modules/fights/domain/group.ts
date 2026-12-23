import type { FighterRef } from './fight';
import { type RankedFighter, type Rankings, isWomens } from './rating';
import { teamsOf } from './team';

/** Every fighter in short, with the best number ever, to group them by country or team. */
export interface RosterFighter extends FighterRef {
  readonly team: string | null;
  readonly women: boolean;
  /** Right after a fight. Null when no fight counted for our Elo. */
  readonly peak: { readonly elo: number; readonly date: string; readonly eventName: string } | null;
}

export type RatedFighter = RosterFighter & { readonly peak: NonNullable<RosterFighter['peak']> };

export type GroupKind = 'country' | 'team';

export interface Group {
  readonly slug: string;
  readonly name: string;
  readonly fighters: readonly RosterFighter[];
}

/** A country or a team in the table of today. */
export interface Standing {
  readonly slug: string;
  readonly name: string;
  /** Tied groups share the place. */
  readonly place: number;
  readonly points: number;
  /** Its fighters in our top 15 of a division, best place first. */
  readonly top: readonly RankedFighter[];
}

/** A country in the all-time table. */
export interface AllTimeStanding {
  readonly slug: string;
  readonly name: string;
  readonly place: number;
  /** Its fighters among the best ever, highest number first. */
  readonly best: readonly RatedFighter[];
}

/** Points go to the first 15 of each division: 15 for No. 1 down to 1 for No. 15. */
export const TOP = 15;
/** The all-time table counts these many men and women: about one woman for every four men, as there are far fewer. */
export const BEST_MEN = 100;
export const BEST_WOMEN = 25;
/** A team needs this many fighters for a page. */
const TEAM_PAGE = 3;
/** One great fighter doesn't make a team. */
export const TEAM_IN_TABLE = 2;

/** The data uses both the country and its nations. */
const UNITED_KINGDOM = ['England', 'Scotland', 'Wales', 'Northern Ireland'];

/** A fighter with two countries, "Japan / South Korea", counts for both. */
export const countriesOf = (field: string | null): string[] => [
  ...new Set(
    (field ?? '')
      .split(' / ')
      .filter(Boolean)
      .map((name) => (UNITED_KINGDOM.includes(name) ? 'United Kingdom' : name)),
  ),
];

export const groupSlug = (name: string) =>
  name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/['’.]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const namesOf = (kind: GroupKind, fighter: Pick<RosterFighter, 'country' | 'team'>) =>
  kind === 'team'
    ? teamsOf(fighter.team)
    : countriesOf(fighter.country).map((name) => ({ key: name, name }));

/** Everyone by country or team, in alphabetical order. Teams with one or two fighters are left out, except the ones in the table. */
export function groupsOf(
  kind: GroupKind,
  roster: readonly RosterFighter[],
  rankings: Rankings | null,
): Group[] {
  const groups = new Map<string, { name: string; fighters: RosterFighter[] }>();
  for (const fighter of roster) {
    for (const { key, name } of namesOf(kind, fighter)) {
      const group = groups.get(key) ?? { name, fighters: [] };
      group.fighters.push(fighter);
      groups.set(key, group);
    }
  }
  const ranked = topFighters(rankings);
  return [...groups.values()]
    .map(({ name, fighters }) => ({ slug: groupSlug(name), name, fighters }))
    .filter(
      ({ slug, fighters }) =>
        slug &&
        (kind === 'country' ||
          fighters.length >= TEAM_PAGE ||
          fighters.filter((f) => ranked.has(f.slug)).length >= TEAM_IN_TABLE),
    )
    .sort((x, y) => x.name.localeCompare(y.name));
}

const topFighters = (rankings: Rankings | null) =>
  new Map(
    rankings?.divisions.flatMap((t) =>
      t.fighters.filter((f) => f.divisionRank <= TOP).map((f) => [f.fighter.slug, f] as const),
    ),
  );

/** Same place for a tie, and the next one skips: 1, 2, 2, 4. */
const placed = <T>(sorted: readonly T[], score: (item: T) => number) =>
  sorted.map((item) => ({
    ...item,
    place: sorted.findIndex((other) => score(other) === score(item)) + 1,
  }));

export const pointsFor = (rank: number) => Math.max(0, TOP + 1 - rank);

/** Most points first. Points treat every division the same, so men and women count alike. */
export function standings(
  groups: readonly Group[],
  rankings: Rankings | null,
  atLeast = 1,
): Standing[] {
  const ranked = topFighters(rankings);
  const rows = groups.map(({ slug, name, fighters }) => {
    const top = fighters
      .flatMap((f) => ranked.get(f.slug) ?? [])
      .sort((x, y) => x.divisionRank - y.divisionRank || y.elo - x.elo);
    return { slug, name, top, points: top.reduce((sum, f) => sum + pointsFor(f.divisionRank), 0) };
  });
  return placed(
    rows
      .filter((r) => r.top.length >= atLeast)
      .sort((x, y) => y.points - x.points || x.name.localeCompare(y.name)),
    (r) => r.points,
  );
}

export const rated = (fighters: readonly RosterFighter[], women: boolean): RatedFighter[] =>
  fighters
    .filter((f): f is RatedFighter => f.women === women && f.peak !== null)
    .sort((x, y) => y.peak.elo - x.peak.elo || x.name.localeCompare(y.name));

/** Who has the most of the best fighters ever, by the highest number each one reached. */
export function allTime(
  groups: readonly Group[],
  roster: readonly RosterFighter[],
): AllTimeStanding[] {
  const best = [
    ...rated(roster, false).slice(0, BEST_MEN),
    ...rated(roster, true).slice(0, BEST_WOMEN),
  ];
  const rows = groups
    .map(({ slug, name, fighters }) => ({
      slug,
      name,
      best: best.filter((b) => fighters.some((f) => f.slug === b.slug)),
    }))
    .filter((r) => r.best.length > 0)
    .sort((x, y) => y.best.length - x.best.length || x.name.localeCompare(y.name));
  return placed(rows, (r) => r.best.length);
}

/** The group's ranked fighters today, highest Elo first. Men and women apart: they never meet, so their numbers don't compare. */
export const rankedIn = (
  group: Group,
  rankings: Rankings | null,
  women: boolean,
): RankedFighter[] => {
  const slugs = new Set(group.fighters.map((f) => f.slug));
  return (rankings?.divisions ?? [])
    .flatMap((t) =>
      t.fighters.filter((f) => slugs.has(f.fighter.slug) && isWomens(f.division) === women),
    )
    .sort((x, y) => y.elo - x.elo);
};

/** Adds the address of each team that has a page; `pages` are the addresses that exist. */
export function linkTeams<T extends { readonly name: string }>(
  teams: readonly T[],
  pages: ReadonlySet<string>,
): (T & { slug: string | null })[] {
  return teams.map((team) => {
    const slug = groupSlug(team.name);
    return { ...team, slug: pages.has(slug) ? slug : null };
  });
}
