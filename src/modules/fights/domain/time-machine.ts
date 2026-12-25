import type { FighterRef } from './fight';

/** Our ranking on any day of the past, knowing only what had happened by then. Days are "2020-07-09". */

/** Our No. 1 of a division on a day. */
export interface DayLeader {
  readonly day: string;
  readonly fighter: FighterRef;
  readonly elo: number;
}

export interface DayStanding extends DayLeader {
  readonly place: number;
}

/** Where a fighter is now. */
export interface Whereabouts {
  readonly slug: string;
  /** Null, like the rank, when the fighter isn't in today's ranking. */
  readonly division: string | null;
  readonly rank: number | null;
  /** Only when the retirement was confirmed. */
  readonly retired: boolean;
  readonly lastFight: string | null;
}

/** Years in a row with the same No. 1 on the same day of the year. */
export interface LeaderRun {
  readonly fighter: FighterRef;
  readonly from: number;
  readonly to: number;
  readonly years: number;
}

export type SinceThen =
  /** Places won (or lost, when negative) since that day. */
  | { readonly kind: 'ranked'; readonly rank: number; readonly moved: number }
  | { readonly kind: 'elsewhere'; readonly rank: number; readonly division: string }
  | { readonly kind: 'retired' }
  | { readonly kind: 'unranked'; readonly last: string | null };

const iso = (date: Date) => date.toISOString().slice(0, 10);
const yearOf = (day: string) => Number(day.slice(0, 4));

/** The day, or the last one of that month when the month is shorter ("2021-02-31" is "2021-02-28"). */
function clamped(year: number, month: number, day: number): string {
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return iso(new Date(Date.UTC(year, month, Math.min(day, last))));
}

export function parseDay(value: string | string[] | undefined): string | null {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && iso(date) === value ? value : null;
}

export function moveMonth(day: string, by: 1 | -1): string {
  const [year = 0, month = 1, date = 1] = day.split('-').map(Number);
  return clamped(year, month - 1 + by, date);
}

/** July 9 of every year from the first day to the last one. */
export function sameDayEachYear(day: string, first: string, last: string): string[] {
  const [, month = 1, date = 1] = day.split('-').map(Number);
  const years = Array.from(
    { length: yearOf(last) - yearOf(first) + 1 },
    (_, i) => yearOf(first) + i,
  );
  return years.map((year) => clamped(year, month - 1, date)).filter((d) => d >= first && d <= last);
}

const oldestFirst = (leaders: readonly DayLeader[]) =>
  [...leaders].sort((x, y) => x.day.localeCompare(y.day));

export function leaderRuns(leaders: readonly DayLeader[]): LeaderRun[] {
  const runs: LeaderRun[] = [];
  for (const { day, fighter } of oldestFirst(leaders)) {
    const year = yearOf(day);
    const last = runs.at(-1);
    if (last?.fighter.slug === fighter.slug && last.to === year - 1)
      runs[runs.length - 1] = { ...last, to: year, years: last.years + 1 };
    else runs.push({ fighter, from: year, to: year, years: 1 });
  }
  return runs;
}

/** Who was behind the No. 1 of that day and led on the same day of a later year, or leads `today` (a slug). In the order of the list. */
export function futureLeaders(
  list: readonly FighterRef[],
  leaders: readonly DayLeader[],
  day: string,
  today?: string,
): FighterRef[] {
  const later = new Set(leaders.filter((l) => l.day > day).map((l) => l.fighter.slug));
  return list.slice(1).filter((f) => later.has(f.slug) || f.slug === today);
}

/** From a place in a division on that day to where the fighter is today. */
export function sinceThen(
  place: number,
  division: string,
  now: Whereabouts | undefined,
): SinceThen {
  if (now && now.rank !== null && now.division !== null) {
    return now.division === division
      ? { kind: 'ranked', rank: now.rank, moved: place - now.rank }
      : { kind: 'elsewhere', rank: now.rank, division: now.division };
  }
  return now?.retired ? { kind: 'retired' } : { kind: 'unranked', last: now?.lastFight ?? null };
}
