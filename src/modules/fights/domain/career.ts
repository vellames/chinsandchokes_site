import type { Locale } from '@/core/locale';
import type { FighterRef, FightMethod, FightSummary, PromotionRef } from './fight';
import type {
  AnalysedFight,
  BoutMethod,
  BoutResult,
  CareerBout,
  FighterProfile,
  FighterSummary,
  FightRecord,
} from './fighter';
import type { FighterRating, RatingChange } from './rating';
import { isDecision, leader, other } from './scoring';
import { wordsFor } from './words';

/** What a fighter's page says about the career, worked out from the fights. */

const NO_FIGHTS: FightRecord = { wins: 0, losses: 0, draws: 0, noContests: 0 };
const DAY = 86_400_000;

export function resultOf({ fight, corner }: Pick<AnalysedFight, 'fight' | 'corner'>): BoutResult {
  if (fight.winner) return fight.winner === corner ? 'win' : 'loss';
  return fight.method === 'draw' ? 'draw' : 'no_contest';
}

export function methodOf(method: FightMethod): BoutMethod | null {
  if (isDecision(method)) return 'decision';
  return method === 'draw' || method === 'no_contest' ? null : (method as BoutMethod);
}

export function tally(results: readonly BoutResult[], from: FightRecord = NO_FIGHTS): FightRecord {
  const count = (result: BoutResult) => results.filter((r) => r === result).length;
  return {
    wins: from.wins + count('win'),
    losses: from.losses + count('loss'),
    draws: from.draws + count('draw'),
    noContests: from.noContests + count('no_contest'),
  };
}

/** "16–1", "36–19–1", "12–3 (1 no contest)". */
export function recordLine(
  { wins, losses, draws, noContests }: FightRecord,
  locale: Locale,
): string {
  const main = [wins, losses, ...(draws > 0 ? [draws] : [])].join('–');
  return noContests > 0 ? wordsFor(locale).career.recordWithNoContests(main, noContests) : main;
}

/** The published professional record plus the fights added to the site after that day. */
export function proRecord(fighter: Pick<FighterProfile, 'record' | 'fights'>): FightRecord | null {
  const { record, fights } = fighter;
  return (
    record && tally(fights.filter((f) => f.fight.event.date > record.date).map(resultOf), record)
  );
}

/** The record inside each promotion we cover, most fights first. */
export function recordsByPromotion(
  fights: readonly AnalysedFight[],
): { promotion: PromotionRef; record: FightRecord }[] {
  const groups = new Map<string, { promotion: PromotionRef; results: BoutResult[] }>();
  for (const fight of fights) {
    const { promotion } = fight.fight.event;
    const group = groups.get(promotion.slug) ?? { promotion, results: [] };
    group.results.push(resultOf(fight));
    groups.set(promotion.slug, group);
  }
  return [...groups.values()]
    .sort((x, y) => y.results.length - x.results.length)
    .map(({ promotion, results }) => ({ promotion, record: tally(results) }));
}

/** The division of the latest fight at a fixed weight, or of the latest fight when there is none. */
export function divisionOf(fights: readonly AnalysedFight[]): string | null {
  const latest = fights.find((f) => f.fight.weightClass !== 'Catchweight') ?? fights[0];
  return latest?.fight.weightClass ?? null;
}

/** How the wins (or losses) we cover came about. */
export function waysTo(
  result: 'win' | 'loss',
  fights: readonly Pick<AnalysedFight, 'fight' | 'corner'>[],
): Record<BoutMethod, number> {
  const ways: Record<BoutMethod, number> = { ko_tko: 0, submission: 0, decision: 0, dq: 0 };
  for (const f of fights) {
    const method = methodOf(f.fight.method);
    if (method && resultOf(f) === result) ways[method] += 1;
  }
  return ways;
}

export interface Averages {
  /** Per minute. */
  readonly landed: number;
  readonly absorbed: number;
  /** 0 to 1; null without a single attempt. */
  readonly accuracy: number | null;
  /** Per 15 minutes, the length of a three-round fight. */
  readonly takedowns: number;
  readonly takedownAccuracy: number | null;
  /** Share of the time spent in control, 0 to 1; null when it was measured in less than half of the time. */
  readonly control: number | null;
  readonly minutes: number;
}

const ENOUGH_MINUTES = 5;

/** Averages over every round we have stats for. Null under five minutes: too little to mean anything. */
export function averages(fights: readonly AnalysedFight[]): Averages | null {
  const sum = {
    seconds: 0,
    landed: 0,
    attempted: 0,
    absorbed: 0,
    takedowns: 0,
    takedownAttempts: 0,
    control: 0,
    controlSeconds: 0,
  };
  for (const { corner, rounds } of fights) {
    for (const { seconds, stats } of rounds) {
      if (seconds === null) continue;
      const mine = stats[corner];
      sum.seconds += seconds;
      sum.landed += mine.significantLanded;
      sum.attempted += mine.significantAttempted;
      sum.absorbed += stats[corner === 'a' ? 'b' : 'a'].significantLanded;
      sum.takedowns += mine.takedownsLanded;
      sum.takedownAttempts += mine.takedownsAttempted;
      if (mine.controlSeconds !== null) {
        sum.control += mine.controlSeconds;
        sum.controlSeconds += seconds;
      }
    }
  }
  const minutes = sum.seconds / 60;
  if (minutes < ENOUGH_MINUTES) return null;
  const share = (part: number, whole: number) => (whole > 0 ? part / whole : null);
  return {
    landed: sum.landed / minutes,
    absorbed: sum.absorbed / minutes,
    accuracy: share(sum.landed, sum.attempted),
    takedowns: (15 * sum.takedowns) / minutes,
    takedownAccuracy: share(sum.takedowns, sum.takedownAttempts),
    control: 2 * sum.controlSeconds >= sum.seconds ? share(sum.control, sum.controlSeconds) : null,
    minutes,
  };
}

/** Decisions of this fighter our AI judge scored, and how many it gave to the official winner. */
export function agreementOf(fights: readonly AnalysedFight[]): {
  decisions: number;
  sameWinner: number;
} {
  const decisions = fights.filter(({ fight }) => isDecision(fight.method) && fight.ai);
  return {
    decisions: decisions.length,
    sameWinner: decisions.filter(({ fight }) => fight.ai && leader(fight.ai) === fight.winner)
      .length,
  };
}

export type CareerEntry =
  | { readonly kind: 'fight'; readonly date: string; readonly entry: AnalysedFight }
  | { readonly kind: 'bout'; readonly date: string; readonly entry: CareerBout };

/**
 * Every professional fight, newest first. A bout on the day of a fight we cover (or the day next to it,
 * because sources disagree on time zones) is that same fight, so only our version is listed.
 */
export function timeline({
  fights,
  bouts,
}: Pick<FighterProfile, 'fights' | 'bouts'>): CareerEntry[] {
  const days = fights.map((f) => Date.parse(f.fight.event.date));
  const covered = (date: string) => days.some((day) => Math.abs(day - Date.parse(date)) <= DAY);
  return [
    ...fights.map((entry) => ({ kind: 'fight' as const, date: entry.fight.event.date, entry })),
    ...bouts
      .filter((b) => !covered(b.date))
      .map((entry) => ({ kind: 'bout' as const, date: entry.date, entry })),
  ].sort((x, y) => y.date.localeCompare(x.date));
}

/** 77 → 6'5" */
export const entryResult = (item: CareerEntry): BoutResult =>
  item.kind === 'fight' ? resultOf(item.entry) : item.entry.result;

export const entryOpponent = (item: CareerEntry): CareerBout['opponent'] =>
  item.kind === 'fight' ? item.entry.fight.fighters[other(item.entry.corner)] : item.entry.opponent;

const isFinish = (item: CareerEntry) => {
  const method = item.kind === 'fight' ? methodOf(item.entry.fight.method) : item.entry.method;
  return method === 'ko_tko' || method === 'submission';
};

export type CareerView = 'all' | 'title' | 'finishes' | 'losses';

/** The whole career first, then each cut of it that has fights and isn't the whole career again. */
export function views(
  entries: readonly CareerEntry[],
  locale: Locale,
): { key: CareerView; label: string; entries: readonly CareerEntry[] }[] {
  const labels = wordsFor(locale).career.views;
  const cuts: { key: CareerView; entries: readonly CareerEntry[] }[] = [
    {
      key: 'title',
      entries: entries.filter((item) => item.kind === 'fight' && item.entry.fight.isTitle),
    },
    { key: 'finishes', entries: entries.filter(isFinish) },
    { key: 'losses', entries: entries.filter((item) => entryResult(item) === 'loss') },
  ];
  return [
    { key: 'all' as const, entries },
    ...cuts.filter((cut) => cut.entries.length > 0 && cut.entries.length < entries.length),
  ].map((view) => ({ key: view.key, label: labels[view.key], entries: view.entries }));
}

export function feet(inches: number): string {
  const whole = Math.round(inches);
  return `${Math.floor(whole / 12)}′${whole % 12}″`;
}

export function summaryRecord(
  fighter: Pick<FighterSummary, 'record'>,
  locale: Locale,
): string | null {
  return fighter.record && recordLine(fighter.record, locale);
}

export interface EloPoint {
  readonly date: string;
  readonly elo: number;
  readonly change: number;
  readonly result: BoutResult;
  readonly opponent: string;
}

/** Elo after each fight night, oldest first. */
export function eloPoints(fights: readonly AnalysedFight[]): EloPoint[] {
  return fights
    .flatMap((entry) => {
      const { fight, corner, elo } = entry;
      if (!elo) return [];
      const opponent = fight.fighters[corner === 'a' ? 'b' : 'a'].name;
      return [
        {
          date: fight.event.date,
          elo: elo.after,
          change: elo.after - elo.before,
          result: resultOf(entry),
          opponent,
        },
      ];
    })
    .reverse();
}

/**
 * How the number moved between one rated fight and the next, by the id of the earlier fight: past opponents keep
 * winning and losing, so the Elo going into a fight is rarely the one that came out of the last. `fights` is newest first.
 */
export function movesBetween(fights: readonly AnalysedFight[]): ReadonlyMap<string, RatingChange> {
  const rated = fights.flatMap(({ fight, elo }) => (elo ? [{ id: fight.id, elo }] : []));
  return new Map(
    rated.flatMap(({ id, elo }, i) => {
      const next = rated[i - 1]?.elo;
      return next && next.before !== elo.after
        ? [[id, { before: elo.after, after: next.before }] as const]
        : [];
    }),
  );
}

export interface BigWin {
  readonly fight: FightSummary;
  readonly opponent: FighterRef;
  /** What the beaten fighter was worth on the way into the fight. */
  readonly opponentElo: number;
}

/** The strongest fighters beaten, by the Elo they had that night. A rival beaten twice counts once. */
export function bestWins(fights: readonly AnalysedFight[], limit = 3): BigWin[] {
  const wins = fights
    .flatMap((entry) => {
      const corner = other(entry.corner);
      const side = entry.fight.elo?.sides[corner];
      return side && resultOf(entry) === 'win'
        ? [{ fight: entry.fight, opponent: entry.fight.fighters[corner], opponentElo: side.before }]
        : [];
    })
    .sort((x, y) => y.opponentElo - x.opponentElo);
  return wins
    .filter((win, i) => wins.findIndex((w) => w.opponent.slug === win.opponent.slug) === i)
    .slice(0, limit);
}

export interface EloSummary {
  /** Today's number for active fighters; the one they left with for everyone else. */
  readonly elo: number;
  readonly peak: number;
  /** Null when the peak is today. */
  readonly peakDate: string | null;
  /** Right after the last fight. An active fighter's number keeps moving with the results of past opponents. */
  readonly afterLast: number;
  /** Day of the last fight that counted. */
  readonly lastDate: string;
}

export function eloSummary(rating: FighterRating, points: readonly EloPoint[]): EloSummary | null {
  const last = points.at(-1);
  if (!last) return null;
  const elo = rating.active ? rating.elo : last.elo;
  const best = points.reduce((x, y) => (y.elo > x.elo ? y : x));
  const now = { elo, afterLast: last.elo, lastDate: last.date };
  return elo > best.elo
    ? { ...now, peak: elo, peakDate: null }
    : { ...now, peak: best.elo, peakDate: best.date };
}

/** What the big number on a fighter's page means. `formatDay` turns a day into words. */
export function eloNote(
  rating: FighterRating,
  { elo, lastDate, afterLast }: EloSummary,
  formatDay: (day: string) => string,
  locale: Locale,
): string {
  const w = wordsFor(locale).career.eloNote;
  if (!rating.active)
    return rating.retired ? w.retired(formatDay(lastDate)) : w.inactive(formatDay(lastDate));
  return w.active({
    through: formatDay(rating.asOf),
    afterLast: afterLast === elo ? null : afterLast,
    unranked: rating.divisionRank === null,
  });
}
