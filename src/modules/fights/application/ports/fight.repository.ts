import type { FightFilter } from '../../domain/fight-filter';
import type { TitleWin, YearLeader } from '../../domain/era';
import type { Gym } from '../../domain/gym';
import type { JudgedRound, SplitCard } from '../../domain/judge';
import type { FighterProfile, FighterSummary } from '../../domain/fighter';
import type { Outcome } from '../../domain/numbers';
import type { RosterFighter } from '../../domain/group';
import type { EloPeak, EloStep, RankedFighter } from '../../domain/rating';
import type { Agreement, EventSummary, Fight, FighterRef, FightSummary } from '../../domain/fight';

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
  /** The rated nights of these fighters since a day (`YYYY-MM-DD`), each fighter's oldest first. */
  listEloSteps(slugs: readonly string[], since: string): Promise<EloStep[]>;
  /** The highest Elo each of these fighters ever reached, in any order; no entry for one who was never rated. */
  listPeaksOf(slugs: readonly string[]): Promise<EloPeak[]>;
  /** Each year's highest Elo right after a fighter's last fight of that year, newest year first. */
  listYearLeaders(): Promise<EloPeak[]>;
  /**
   * The two highest Elos of each weight class at the end of each year, among the fighters whose last fight by then
   * was in that class and no more than 18 months old. Whoever won a class's most recent title fight stays in that
   * class, whatever the class of the last fight. The Elo is the one right after each fighter's last rated night.
   */
  listYearStandings(): Promise<YearLeader[]>;
  /** Every title fight somebody won, in any order. */
  listTitleWins(): Promise<TitleWin[]>;
  /** Wins by the fighter with the lower Elo, widest gap first, when both had at least `nights` rated nights behind them. */
  listUpsets(limit: number, nights: number): Promise<FightSummary[]>;
  /** Every fight in short: how it ended and what our Elo said before it, in any order. */
  listOutcomes(): Promise<Outcome[]>;
  /** Every round an official judge scored, in any order. */
  listJudgedRounds(): Promise<JudgedRound[]>;
  /** One judge's total on each split or majority decision they scored, newest first. */
  listSplitCardsOf(judgeSlug: string): Promise<SplitCard[]>;
  /** Every fighter in short, with the best number ever. */
  listRoster(): Promise<RosterFighter[]>;
  /** Every fighter with at least one gym in the history. */
  listGyms(): Promise<{ slug: string; gyms: readonly Gym[] }[]>;
  /** Every fight of these fighters. */
  listFightsOf(slugs: readonly string[]): Promise<FightSummary[]>;
  /** Every fighter with the last update, for the sitemap, the stories and the image credits. */
  listFighterIndex(): Promise<(FighterRef & { updatedAt: Date })[]>;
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
