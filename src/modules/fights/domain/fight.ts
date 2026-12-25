import type { TeamThen } from './gym';
import type { FightElo } from './rating';

/** "a" and "b" are the two corners, in the order the bout was announced ("A vs. B"). */
export type Corner = 'a' | 'b';

export type FightMethod =
  | 'decision_unanimous'
  | 'decision_split'
  | 'decision_majority'
  | 'draw'
  | 'ko_tko'
  | 'submission'
  | 'dq'
  | 'no_contest';

export interface FighterPhoto {
  readonly url: string;
  /** The credit of the photo behind the drawing: each part is null when we don't have it. */
  readonly author: string | null;
  readonly license: string | null;
  /** Also null for public domain photos. */
  readonly licenseUrl: string | null;
  readonly sourceUrl: string | null;
}

export interface FighterRef {
  readonly name: string;
  /** For running text: "Strickland", "Song", "Della Maddalena". */
  readonly shortName: string;
  readonly slug: string;
  readonly country: string | null;
  readonly photo: FighterPhoto | null;
}

/** Who runs the event: UFC, Contender Series... */
export interface PromotionRef {
  readonly slug: string;
  readonly shortName: string;
}

export interface EventRef {
  readonly slug: string;
  readonly name: string;
  /** Calendar day, "2026-05-09". */
  readonly date: string;
  readonly venue: string | null;
  readonly city: string | null;
  readonly promotion: PromotionRef;
}

export interface EventSummary extends EventRef {
  readonly fightCount: number;
}

export interface FightSummary {
  readonly id: string;
  readonly slug: string;
  readonly event: EventRef;
  /** Order on the card, 1 = main event. */
  readonly position: number;
  readonly weightClass: string;
  readonly isTitle: boolean;
  readonly fighters: Readonly<Record<Corner, FighterRef>>;
  readonly method: FightMethod;
  readonly methodDetail: string | null;
  readonly winner: Corner | null;
  readonly endRound: number;
  /** Seconds into the last round. */
  readonly endSecond: number;
  /** Our AI judge's total over the completed rounds; null when no round was completed or the stats it needs are missing. */
  readonly ai: ScorePair | null;
  /** The fight went to the cards and our AI judge had the other fighter ahead. */
  readonly aiDisagrees: boolean;
  /** What the fight did to our Elo. Null for no contests, disqualifications and before the first ratings import. */
  readonly elo: FightElo | null;
}

export type ScorePair = Readonly<Record<Corner, number>>;

export interface CornerStats {
  readonly knockdowns: number;
  readonly significantLanded: number;
  readonly significantAttempted: number;
  readonly headLanded: number;
  readonly bodyLanded: number;
  readonly legLanded: number;
  readonly takedownsLanded: number;
  readonly takedownsAttempted: number;
  readonly submissionAttempts: number;
  /** Null when nobody measured it: most fights before 2001 and the first Contender Series seasons. */
  readonly controlSeconds: number | null;
}

export interface Takedown {
  readonly corner: Corner;
  readonly second: number;
  readonly landed: boolean;
}

export interface AiRound {
  /** Who won the round, before the referee's point deductions. */
  readonly winner: Corner | null;
  /** Point deductions are already taken off, as on the official cards. */
  readonly score: ScorePair;
  /** 0.5 (coin flip) to 1. */
  readonly confidence: number;
  readonly factors: readonly string[];
}

export interface Round {
  readonly number: number;
  /** How long the round lasted. Null for old fights whose round length we don't know. */
  readonly seconds: number | null;
  /** Time spent on the ground, when known. */
  readonly groundSeconds: number | null;
  readonly stats: Readonly<Record<Corner, CornerStats>>;
  /** Null when the timeline does not match the official count. */
  readonly takedowns: readonly Takedown[] | null;
  /** Null for the round a finish cut short (judges never score it) and when the stats it needs are missing. */
  readonly ai: AiRound | null;
}

export interface Scorecard {
  readonly judge: string;
  /** The judge's page, when the card came with one. */
  readonly slug?: string;
  /** One entry per scored round, round 1 first. Point deductions are already taken off. */
  readonly rounds: readonly ScorePair[];
}

export interface Deduction {
  readonly corner: Corner;
  readonly round: number;
  readonly points: number;
}

export interface Fight extends FightSummary {
  /** Where each one trained that year. Empty when we don't know. */
  readonly teams: Readonly<Record<Corner, readonly TeamThen[]>>;
  readonly scheduledRounds: number;
  readonly referee: string | null;
  readonly deductions: readonly Deduction[];
  readonly rounds: readonly Round[];
  readonly scorecards: readonly Scorecard[];
  /** Hand-written text, when an editor added it. */
  readonly headline: string | null;
  readonly dek: string | null;
  readonly updatedAt: Date;
}

/** Fights where our AI judge can be compared with the official decision. */
export interface Agreement {
  readonly decisions: number;
  readonly sameWinner: number;
}

/** Years with at least one event, in the order of the list (newest first). */
export function yearsOf(events: readonly Pick<EventRef, 'date'>[]): string[] {
  return [...new Set(events.map((event) => event.date.slice(0, 4)))];
}
