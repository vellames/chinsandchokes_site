import type { Corner } from './fight';
import { DIVISIONS, divisionSlug } from './rating';

/** The closest fights ever judged: where the judges split the most rounds, and our AI judge was the least sure. */

/** A decision, with who each judge gave each round to. */
export interface JudgedDecision {
  readonly fightId: string;
  /** Calendar day, "2026-05-09". */
  readonly date: string;
  readonly division: string;
  readonly isTitle: boolean;
  readonly rounds: readonly {
    /** Null for an even round. */
    readonly picks: readonly (Corner | null)[];
    /** Our AI judge's, 0.5 (coin flip) to 1; null when it didn't score the round. */
    readonly confidence: number | null;
  }[];
}

export interface CloseFight extends Omit<JudgedDecision, 'rounds'> {
  /** Rounds where the judges didn't all pick the same winner. */
  readonly split: number;
  readonly rounds: number;
  /** Our AI judge's confidence, averaged over the rounds: 0.5 (coin flip) to 1. */
  readonly sureness: number;
}

const FULL_PANEL = 3;
const FEWEST_ROUNDS = 3;

/** Only fights with every card and every AI round, so that they can be compared. */
export function closestFirst(decisions: readonly JudgedDecision[]): CloseFight[] {
  return decisions
    .flatMap(({ rounds, ...fight }): CloseFight[] => {
      const sure = rounds.flatMap((r) => (r.confidence === null ? [] : [r.confidence]));
      const complete =
        rounds.length >= FEWEST_ROUNDS &&
        sure.length === rounds.length &&
        rounds.every((r) => r.picks.length >= FULL_PANEL);
      if (!complete) return [];
      return [
        {
          ...fight,
          split: rounds.filter((r) => new Set(r.picks).size > 1).length,
          rounds: rounds.length,
          sureness: sure.reduce((sum, c) => sum + c, 0) / sure.length,
        },
      ];
    })
    .sort((x, y) => y.split - x.split || x.sureness - y.sureness);
}

export type CloseFilter =
  | { readonly kind: 'all' | 'titles' }
  | { readonly kind: 'division'; readonly slug: string }
  | { readonly kind: 'year'; readonly year: string };

/** What `?show=` asks for: "titles", a year or the slug of a division. Anything else is the whole list. */
export function parseCloseFilter(value: string | string[] | undefined): CloseFilter {
  if (typeof value !== 'string') return { kind: 'all' };
  if (value === 'titles') return { kind: 'titles' };
  if (/^(19|20)\d\d$/.test(value)) return { kind: 'year', year: value };
  return DIVISIONS.some((d) => divisionSlug(d) === value)
    ? { kind: 'division', slug: value }
    : { kind: 'all' };
}

export function matchesClose(fight: CloseFight, filter: CloseFilter): boolean {
  switch (filter.kind) {
    case 'all':
      return true;
    case 'titles':
      return fight.isTitle;
    case 'division':
      return divisionSlug(fight.division) === filter.slug;
    case 'year':
      return fight.date.startsWith(filter.year);
  }
}
