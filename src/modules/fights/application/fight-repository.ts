import type { Gym } from "../domain/gym";
import type { FighterProfile, FighterSummary } from "../domain/fighter";
import type { RosterFighter } from "../domain/group";
import type { EloPeak, RankedFighter } from "../domain/rating";
import type { Agreement, EventSummary, Fight, FightSummary } from "../domain/fight";

/** Port: where finished fights come from. */
export interface FightRepository {
  /** Events with at least one fight, newest first. */
  listEvents(): Promise<EventSummary[]>;
  findEvent(slug: string): Promise<EventSummary | null>;
  /** The fights of one event, main event first; empty when the event does not exist. */
  listEventFights(eventSlug: string): Promise<FightSummary[]>;
  search(query: FightQuery): Promise<{ items: FightSummary[]; total: number }>;
  findFight(eventSlug: string, fightSlug: string): Promise<Fight | null>;
  agreement(): Promise<Agreement>;
  findFighter(slug: string): Promise<FighterProfile | null>;
  /** In alphabetical order. */
  searchFighters(query: FighterQuery): Promise<{ items: FighterSummary[]; total: number }>;
  /** Every ranked fighter of every division, in any order; null before the first ratings import. */
  listRanked(): Promise<{ asOf: string; fighters: RankedFighter[] } | null>;
  /** The highest Elos ever reached, one per fighter, best first. */
  listPeaks(limit: number): Promise<EloPeak[]>;
  /** Each year's highest Elo right after a fighter's last fight of that year, newest year first. */
  listYearLeaders(): Promise<EloPeak[]>;
  /** Wins by the fighter with the lower Elo, widest gap first, when both had at least `nights` rated nights behind them. */
  listUpsets(limit: number, nights: number): Promise<FightSummary[]>;
  /** Every fighter in short, with the best number ever. */
  listRoster(): Promise<RosterFighter[]>;
  /** Every fighter with at least one gym in the history. */
  listGyms(): Promise<{ slug: string; gyms: readonly Gym[] }[]>;
  /** Every fight of these fighters. */
  listFightsOf(slugs: readonly string[]): Promise<FightSummary[]>;
  /** Address and last update of every fighter, for the sitemap. */
  listFighterIndex(): Promise<{ slug: string; name: string; shortName: string; country: string | null; updatedAt: Date }[]>;
  /** Address and last update of every fight, for the sitemap. */
  listFightIndex(): Promise<{ eventSlug: string; slug: string; updatedAt: Date }[]>;
}

export interface FightQuery {
  /** Part of a fighter's name. */
  readonly name: string | null;
  readonly filter: FightFilter;
  readonly limit: number;
  readonly offset: number;
}

export interface FighterQuery {
  /** Part of the name. */
  readonly name: string | null;
  /** First letter of the name, lowercase; ignored when there is a name. */
  readonly letter: string | null;
  readonly limit: number;
  readonly offset: number;
}

export const FIGHT_FILTERS = ["all", "decisions", "finishes", "disagreed"] as const;
export type FightFilter = (typeof FIGHT_FILTERS)[number];
