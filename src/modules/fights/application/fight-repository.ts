import type { Agreement, EventSummary, Fight, FightSummary } from "../domain/fight";

/** Port: where finished fights come from. */
export interface FightRepository {
  /** Events with at least one fight, newest first. */
  listEvents(): Promise<EventSummary[]>;
  /** The fights of one event, main event first; empty when the event does not exist. */
  listEventFights(eventSlug: string): Promise<FightSummary[]>;
  search(query: FightQuery): Promise<{ items: FightSummary[]; total: number }>;
  findFight(eventSlug: string, fightSlug: string): Promise<Fight | null>;
  agreement(): Promise<Agreement>;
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

export const FIGHT_FILTERS = ["all", "decisions", "finishes", "disagreed"] as const;
export type FightFilter = (typeof FIGHT_FILTERS)[number];
