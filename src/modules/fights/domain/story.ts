import type { Locale } from '@/core/locale';
import type { Corner, Fight, FightSummary, FighterRef, Round, ScorePair } from './fight';
import {
  decidingRound,
  disputedRounds,
  leader,
  other,
  roundVotes,
  total,
  wentToCards,
} from './scoring';
import { type CardAtFinish, lookup, type WinMethod, type Words, wordsFor } from './words';

/**
 * The words on the fight pages, written from the numbers alone. Every sentence states something the
 * stats or the scorecards say, so it can run for hundreds of fights without inventing anything.
 * Which sentence applies is decided here; how it reads in each language is in `words/`.
 */

type Names = Readonly<Record<Corner, string>>;

/** Short names, or full ones when both fighters share a last name. */
export function names(
  fighters: Readonly<Record<Corner, Pick<FighterRef, 'name' | 'shortName'>>>,
): Names {
  const short = { a: fighters.a.shortName, b: fighters.b.shortName };
  return short.a === short.b ? { a: fighters.a.name, b: fighters.b.name } : short;
}

export function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

const plain = (score: ScorePair, first: Corner) => `${score[first]}–${score[other(first)]}`;

type Won = { readonly winner: Corner; readonly method: WinMethod };

/** Somebody won: the method is neither a draw nor a no contest. */
const isWon = <T extends Pick<FightSummary, 'winner'>>(fight: T): fight is T & Won =>
  fight.winner !== null;

export function decisionName(method: FightSummary['method'], locale: Locale): string {
  const { decision } = wordsFor(locale).story;
  if (method === 'decision_split' || method === 'decision_majority') return decision(method);
  return decision('decision_unanimous');
}

const noWinner = (fight: FightSummary, w: Words['story']) =>
  fight.method === 'draw' ? w.draw : w.noContest;

/** "Strickland, split decision", "Van, KO/TKO in round 5", "Draw". */
export function resultLine(fight: FightSummary, locale: Locale): string {
  const w = wordsFor(locale).story;
  if (!isWon(fight)) return noWinner(fight, w);
  return w.result(names(fight.fighters)[fight.winner], fight.method, fight.endRound);
}

/** The result without the winner, as a sentence start: "Split decision", "KO/TKO in round 5", "Draw". */
export function howItEnded(fight: FightSummary, locale: Locale): string {
  const w = wordsFor(locale).story;
  return isWon(fight) ? w.endingAlone(fight.method, fight.endRound) : noWinner(fight, w);
}

/** Our AI judge's card with the leader first: "Chimaev 48–47", "Even, 28–28". */
export function aiLine(fight: FightSummary, locale: Locale): string | null {
  if (!fight.ai) return null;
  const w = wordsFor(locale).story;
  const lead = leader(fight.ai);
  return lead
    ? w.aiAhead(names(fight.fighters)[lead], fight.ai[lead], fight.ai[other(lead)])
    : w.aiEven(fight.ai.a, fight.ai.b);
}

export function matchup(fight: Pick<FightSummary, 'fighters'>, locale: Locale): string {
  const n = names(fight.fighters);
  return wordsFor(locale).story.versus(n.a, n.b);
}

export function headline(fight: Fight, locale: Locale): string {
  if (fight.headline) return fight.headline;
  const w = wordsFor(locale).story.headline;
  const n = names(fight.fighters);
  if (fight.method === 'no_contest') return w.noContest(n.a, n.b);
  if (fight.method === 'draw') return w.draw(n.a, n.b);
  const winner = fight.winner;
  if (!winner) return matchup(fight, locale);
  const [won, lost] = [n[winner], n[other(winner)]];
  if (fight.method === 'dq') return w.dq(won, lost);
  if (fight.method === 'ko_tko') return w.koTko(won, lost, fight.endRound);
  if (fight.method === 'submission') return w.submission(won, lost, fight.endRound);
  if (decidingRound(fight)) return w.oneRound(n.a, n.b);
  if (fight.method === 'decision_split') return w.split(n.a, n.b);
  if (fight.method === 'decision_majority') return w.majority(won, lost);
  return w.unanimous(won, lost);
}

export function dek(fight: Fight, locale: Locale): string {
  if (fight.dek) return fight.dek;
  const w = wordsFor(locale).story.dek;
  if (fight.method === 'no_contest') return w.noContest(fight.endRound);
  if (!wentToCards(fight.method)) {
    return w.finish({
      detail: fight.methodDetail,
      time: clock(fight.endSecond),
      round: fight.endRound,
      card: cardAtFinish(fight),
    });
  }
  if (fight.scorecards.length === 0) return fight.ai ? w.unconfirmed : w.noScores;
  const deciding = decidingRound(fight);
  if (deciding) return w.oneRound(deciding, fight.isTitle);
  const disputed = disputedRounds(fight);
  return disputed.length === 0 ? w.agreed : w.disagreed(disputed);
}

function cardAtFinish(fight: Fight): CardAtFinish {
  if (!fight.ai) return { kind: 'none' };
  const lead = leader(fight.ai);
  if (!lead) return { kind: 'even' };
  return {
    kind: 'ahead',
    name: names(fight.fighters)[lead],
    untilThen: lead !== fight.winner,
    rounds: completed(fight),
  };
}

function completed(fight: Pick<Fight, 'rounds'>): number {
  return fight.rounds.filter((r) => r.ai).length;
}

/** "1 and 3", "Ana, Bia and Cris". */
export function list(items: readonly string[], locale: Locale): string {
  return wordsFor(locale).text.list(items);
}

/** The fight was stopped in this round, so judges never scored it. */
export function cutShort(fight: Pick<FightSummary, 'method' | 'endRound'>, round: number): boolean {
  return round === fight.endRound && !wentToCards(fight.method);
}

/** Why there is no card from our AI judge. */
export function noAiReason(
  fight: Pick<FightSummary, 'method' | 'endRound'>,
  locale: Locale,
): string {
  const w = wordsFor(locale).story.noAi;
  return cutShort(fight, 1) ? w.endedEarly : w.notScored;
}

/** Who took the round, for the heading of the round panel. */
export function roundTitle(fight: Fight, round: Round, locale: Locale): string {
  const w = wordsFor(locale).story.roundTitle;
  const n = names(fight.fighters);
  if (cutShort(fight, round.number)) return w.finish(round.number);
  const votes = roundVotes(fight, round.number);
  const cards = votes.a + votes.b + votes.even;
  if (cards > 0) {
    if (votes.a === cards) return w.won(round.number, n.a);
    if (votes.b === cards) return w.won(round.number, n.b);
    return w.split(round.number);
  }
  if (!round.ai) return w.plain(round.number);
  return round.ai.winner ? w.onOurCard(round.number, n[round.ai.winner]) : w.even(round.number);
}

const CONTROL_WORTH_SAYING = 45;
const CORNERS = ['a', 'b'] as const;

/** Two to four plain sentences about the round. */
export function roundText(fight: Fight, round: Round, locale: Locale): string {
  const { text, story } = wordsFor(locale);
  const w = story.round;
  const n = names(fight.fighters);
  return text.sentences([
    strikes(round, n, w),
    ...CORNERS.flatMap((corner) => actions(round.stats[corner], n[corner], w)),
    ...fight.deductions
      .filter((d) => d.round === round.number)
      .map((d) => w.deduction(d.points, n[d.corner])),
    ...judged(fight, round, n, w),
  ]);
}

function strikes(round: Round, n: Names, w: Words['story']['round']): string {
  const { a, b } = round.stats;
  if (a.significantLanded === 0 && b.significantLanded === 0) return w.noStrikes;
  if (a.significantLanded === b.significantLanded) return w.sameStrikes(a.significantLanded);
  const top: Corner = a.significantLanded > b.significantLanded ? 'a' : 'b';
  return w.moreStrikes(
    n[top],
    round.stats[top].significantLanded,
    round.stats[other(top)].significantLanded,
  );
}

/** What a fighter did besides striking, when there is anything to say. */
function actions(s: Round['stats'][Corner], name: string, w: Words['story']['round']): string[] {
  const did = {
    knockdowns: s.knockdowns,
    takedowns:
      s.takedownsLanded > 0 ? { landed: s.takedownsLanded, attempted: s.takedownsAttempted } : null,
    control:
      s.controlSeconds !== null && s.controlSeconds >= CONTROL_WORTH_SAYING
        ? clock(s.controlSeconds)
        : null,
    submissions: s.submissionAttempts,
  };
  const any = did.knockdowns > 0 || did.takedowns || did.control || did.submissions > 0;
  return any ? [w.actions(name, did)] : [];
}

/** Who the official judges gave the round to. */
function judged(fight: Fight, round: Round, n: Names, w: Words['story']['round']): string[] {
  const votes = roundVotes(fight, round.number);
  const cards = votes.a + votes.b + votes.even;
  if (cards === 0) return [];
  const all = CORNERS.find((corner) => votes[corner] === cards);
  if (all) return [w.allJudges(cards, n[all])];
  const sides = CORNERS.filter((corner) => votes[corner] > 0).map((corner) => ({
    name: n[corner],
    votes: votes[corner],
  }));
  return [w.votes(sides, votes.even)];
}

/** What moved our AI judge in a round ("head strikes"), as the model names it, in the reader's language. */
export function factorName(factor: string, locale: Locale): string {
  return lookup(wordsFor(locale).story.factors, factor) ?? factor;
}

/** What to look for in the next fight, taken from what moved our AI judge most in this one. */
export function lesson(fight: Fight, locale: Locale): string | null {
  const focus = decidingRound(fight);
  const rounds = focus ? fight.rounds.filter((r) => r.number === focus) : fight.rounds;
  const tally = new Map<string, number>();
  for (const round of rounds) {
    round.ai?.factors.forEach((factor, i) =>
      tally.set(factor, (tally.get(factor) ?? 0) + (i === 0 ? 2 : 1)),
    );
  }
  const [top] = [...tally.entries()].sort((x, y) => y[1] - x[1]);
  return top ? lookup(wordsFor(locale).story.lessons, top[0]) : null;
}

export function totals(fight: Pick<Fight, 'rounds'>, corner: Corner) {
  const sum = (pick: (s: Round['stats']['a']) => number) =>
    fight.rounds.reduce((t, r) => t + pick(r.stats[corner]), 0);
  const measured = fight.rounds.every((r) => r.stats[corner].controlSeconds !== null);
  return {
    significantLanded: sum((s) => s.significantLanded),
    headLanded: sum((s) => s.headLanded),
    bodyLanded: sum((s) => s.bodyLanded),
    legLanded: sum((s) => s.legLanded),
    takedownsLanded: sum((s) => s.takedownsLanded),
    takedownsAttempted: sum((s) => s.takedownsAttempted),
    submissionAttempts: sum((s) => s.submissionAttempts),
    controlSeconds: measured ? sum((s) => s.controlSeconds ?? 0) : null,
    knockdowns: sum((s) => s.knockdowns),
  };
}

/** Judges' totals with the winner's (or corner a's) number first: "48–47, 48–47, 47–48". */
export function officialTotals(fight: Fight): string | null {
  if (fight.scorecards.length === 0) return null;
  const first = fight.winner ?? 'a';
  return fight.scorecards.map((card) => plain(total(card), first)).join(', ');
}

/** The line above the scorecards: what is missing, where the judges split, and any point taken away. */
export function cardsNote(fight: Fight, locale: Locale): string {
  const { text, story } = wordsFor(locale);
  const w = story.cards;
  const disputed = disputedRounds(fight);
  const short = names(fight.fighters);
  return text.sentences([
    ...(fight.ai ? [] : [w.noAi]),
    fight.scorecards.length === 0
      ? wentToCards(fight.method)
        ? w.unconfirmed
        : w.notPublic
      : disputed.length > 0
        ? w.disagreed(disputed)
        : w.agreed,
    ...fight.deductions.map((d) =>
      w.deduction({
        points: d.points,
        name: short[d.corner],
        round: d.round,
        included: Boolean(fight.rounds[d.round - 1]?.ai),
      }),
    ),
  ]);
}
