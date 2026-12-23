import type { Stint } from "./gym";
import type { Corner, FighterRef, FightSummary, Round } from "./fight";
import type { FighterRating, OfficialRank, RatingChange } from "./rating";

export interface FightRecord {
  readonly wins: number;
  readonly losses: number;
  readonly draws: number;
  readonly noContests: number;
}

export type BoutResult = "win" | "loss" | "draw" | "no_contest";
export type BoutMethod = "decision" | "ko_tko" | "submission" | "dq";

/** A fight of the fighter's career that has no page here, usually in another promotion. */
export interface CareerBout {
  /** Calendar day, "2026-05-09". */
  readonly date: string;
  readonly opponent: { readonly name: string; readonly shortName: string; readonly slug: string | null; readonly country: string | null };
  readonly eventName: string | null;
  readonly result: BoutResult;
  readonly method: BoutMethod | null;
  readonly endRound: number | null;
  readonly endSecond: number | null;
}

/** One fight we analyse, seen from this fighter's side. */
export interface AnalysedFight {
  readonly fight: FightSummary;
  readonly corner: Corner;
  readonly rounds: readonly Pick<Round, "seconds" | "stats">[];
  /** What the fight night did to our Elo. Null for no contests, disqualifications and all but the last fight of a tournament night. */
  readonly elo: RatingChange | null;
}

export interface FighterSummary extends FighterRef {
  readonly nickname: string | null;
  /** Professional record in every promotion, as published on `date`. */
  readonly record: (FightRecord & { readonly date: string }) | null;
}

export interface FighterProfile extends FighterSummary {
  readonly birthDate: string | null;
  readonly heightInches: number | null;
  readonly reachInches: number | null;
  readonly stance: string | null;
  readonly team: string | null;
  /** Oldest first, the ones with no year at the end. */
  readonly gyms: readonly Stint[];
  /** Null before the first ratings import. */
  readonly rating: FighterRating | null;
  readonly official: readonly OfficialRank[];
  /** Newest first. */
  readonly fights: readonly AnalysedFight[];
  /** Newest first. */
  readonly bouts: readonly CareerBout[];
}
