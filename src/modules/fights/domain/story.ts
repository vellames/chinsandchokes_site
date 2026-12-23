import type { Corner, Fight, FightSummary, FighterRef, Round, ScorePair } from './fight';
import {
  decidingRound,
  disputedRounds,
  isDecision,
  leader,
  other,
  roundVotes,
  total,
  wentToCards,
} from './scoring';

/**
 * The words on the fight pages, written from the numbers alone. Every sentence states something the
 * stats or the scorecards say, so it can run for hundreds of fights without inventing anything.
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

const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const plain = (score: ScorePair, first: Corner) => `${score[first]}–${score[other(first)]}`;

export function decisionName(method: FightSummary['method']): string {
  if (method === 'decision_split') return 'split decision';
  if (method === 'decision_majority') return 'majority decision';
  return 'unanimous decision';
}

/** "Strickland, split decision", "Van, KO/TKO in round 5", "Draw". */
export function resultLine(fight: FightSummary): string {
  if (!fight.winner) return fight.method === 'draw' ? 'Draw' : 'No contest';
  return `${names(fight.fighters)[fight.winner]}, ${ending(fight)}`;
}

function ending(fight: FightSummary): string {
  if (isDecision(fight.method)) return decisionName(fight.method);
  const how = { ko_tko: 'KO/TKO', submission: 'submission', dq: 'disqualification' }[
    fight.method as 'ko_tko' | 'submission' | 'dq'
  ];
  return `${how} in round ${fight.endRound}`;
}

/** The result without the winner, as a sentence start: "Split decision", "KO/TKO in round 5", "Draw". */
export function howItEnded(fight: FightSummary): string {
  const text = fight.winner ? ending(fight) : resultLine(fight);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Our AI judge's card with the leader first: "Chimaev 48–47", "Even, 28–28". */
export function aiLine(fight: FightSummary): string | null {
  if (!fight.ai) return null;
  const lead = leader(fight.ai);
  return lead
    ? `${names(fight.fighters)[lead]} ${plain(fight.ai, lead)}`
    : `Even, ${plain(fight.ai, 'a')}`;
}

export function matchup(fight: Pick<FightSummary, 'fighters'>): string {
  const n = names(fight.fighters);
  return `${n.a} vs. ${n.b}`;
}

export function headline(fight: Fight): string {
  if (fight.headline) return fight.headline;
  const n = names(fight.fighters);
  const pair = matchup(fight);
  if (fight.method === 'no_contest') return `${pair} ended with no winner`;
  if (fight.method === 'draw') return `${pair} ended in a draw`;
  const winner = fight.winner;
  if (!winner) return pair;
  const [w, l] = [n[winner], n[other(winner)]];
  if (fight.method === 'dq') return `${w} beat ${l} by disqualification`;
  if (fight.method === 'ko_tko') return `${w} stopped ${l} in round ${fight.endRound}`;
  if (fight.method === 'submission') return `${w} submitted ${l} in round ${fight.endRound}`;
  if (decidingRound(fight)) return `${pair} came down to one round`;
  if (fight.method === 'decision_split') return `${pair} split the judges`;
  if (fight.method === 'decision_majority') return `${w} edged ${l} on two of three cards`;
  return `${w} beat ${l} on all three cards`;
}

export function dek(fight: Fight): string {
  if (fight.dek) return fight.dek;
  if (fight.method === 'no_contest') {
    return `The fight was stopped in round ${fight.endRound} and officially doesn't count for either fighter.`;
  }
  if (!wentToCards(fight.method)) {
    const detail = fight.methodDetail ? `${fight.methodDetail}, ` : '';
    const lead = fight.ai ? leader(fight.ai) : null;
    const n = names(fight.fighters);
    const time = `${detail}${clock(fight.endSecond)} of round ${fight.endRound}.`;
    if (!fight.ai) return time;
    if (!lead) return `${time} Our AI judge had it even until then.`;
    return `${time} Our AI judge had ${n[lead]} ahead ${lead === fight.winner ? '' : 'until then '}after ${count(completed(fight), 'round')}.`;
  }
  if (fight.scorecards.length === 0 && !fight.ai)
    return 'There are no round scores on record for this fight, so we show the result and the stats.';
  if (fight.scorecards.length === 0)
    return "We couldn't confirm the judges' round scores, so we only show the result.";
  const deciding = decidingRound(fight);
  if (deciding) {
    const stake = fight.isTitle ? 'and it decided the title' : 'and it decided the fight';
    return `The judges agreed on every round but one. Round ${deciding} split them, ${stake}.`;
  }
  const disputed = disputedRounds(fight);
  if (disputed.length === 0) return 'The three judges agreed on who won every round.';
  return `The judges disagreed on ${disputed.length === 1 ? 'round' : 'rounds'} ${list(disputed.map(String))}.`;
}

function completed(fight: Pick<Fight, 'rounds'>): number {
  return fight.rounds.filter((r) => r.ai).length;
}

export function list(items: readonly string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;
}

/** The fight was stopped in this round, so judges never scored it. */
export function cutShort(fight: Pick<FightSummary, 'method' | 'endRound'>, round: number): boolean {
  return round === fight.endRound && !wentToCards(fight.method);
}

/** Why there is no card from our AI judge. */
export function noAiReason(fight: Pick<FightSummary, 'method' | 'endRound'>): string {
  return cutShort(fight, 1) ? 'Ended before a full round' : 'Not scored by our AI judge';
}

/** Who took the round, for the heading of the round panel. */
export function roundTitle(fight: Fight, round: Round): string {
  const n = names(fight.fighters);
  if (cutShort(fight, round.number)) return `Round ${round.number}: the finish`;
  const votes = roundVotes(fight, round.number);
  const cards = votes.a + votes.b + votes.even;
  if (cards > 0) {
    if (votes.a === cards) return `Round ${round.number}: ${n.a}`;
    if (votes.b === cards) return `Round ${round.number}: ${n.b}`;
    return `Round ${round.number}: the judges split`;
  }
  if (!round.ai) return `Round ${round.number}`;
  return round.ai.winner
    ? `Round ${round.number}: ${n[round.ai.winner]} on our card`
    : `Round ${round.number}: even`;
}

const CONTROL_WORTH_SAYING = 45;

/** Two to four plain sentences about the round. */
export function roundText(fight: Fight, round: Round): string {
  const n = names(fight.fighters);
  const { a, b } = round.stats;
  const out: string[] = [];

  if (a.significantLanded === 0 && b.significantLanded === 0) {
    out.push('Neither fighter landed a significant strike.');
  } else if (a.significantLanded === b.significantLanded) {
    out.push(`Both landed ${count(a.significantLanded, 'significant strike')}.`);
  } else {
    const top: Corner = a.significantLanded > b.significantLanded ? 'a' : 'b';
    out.push(
      `${n[top]} landed ${count(round.stats[top].significantLanded, 'significant strike')} to ${round.stats[other(top)].significantLanded}.`,
    );
  }

  for (const corner of ['a', 'b'] as const) {
    const s = round.stats[corner];
    const did: string[] = [];
    if (s.knockdowns > 0) did.push(`scored ${count(s.knockdowns, 'knockdown')}`);
    if (s.takedownsLanded > 0)
      did.push(`landed ${s.takedownsLanded} of ${count(s.takedownsAttempted, 'takedown')}`);
    if (s.controlSeconds !== null && s.controlSeconds >= CONTROL_WORTH_SAYING)
      did.push(`held control for ${clock(s.controlSeconds)}`);
    if (s.submissionAttempts > 0) did.push(`tried ${count(s.submissionAttempts, 'submission')}`);
    if (did.length > 0) out.push(`${n[corner]} ${list(did)}.`);
  }

  const taken = fight.deductions.filter((d) => d.round === round.number);
  for (const d of taken)
    out.push(`The referee took ${count(d.points, 'point')} from ${n[d.corner]}.`);

  const votes = roundVotes(fight, round.number);
  const cards = votes.a + votes.b + votes.even;
  if (cards > 0) {
    for (const corner of ['a', 'b'] as const) {
      if (votes[corner] === cards)
        out.push(`${cards === 3 ? 'All three' : `All ${cards}`} judges gave it to ${n[corner]}.`);
    }
    if (votes.a < cards && votes.b < cards) {
      const parts: string[] = [];
      for (const corner of ['a', 'b'] as const)
        if (votes[corner] > 0) parts.push(`${votes[corner]} for ${n[corner]}`);
      if (votes.even > 0) parts.push(`${votes.even} even`);
      out.push(`Judges: ${parts.join(', ')}.`);
    }
  }
  return out.join(' ');
}

const FACTOR_LESSON: Readonly<Record<string, string>> = {
  'head strikes':
    'Clean shots to the head are the easiest thing for a judge to see. Count those before you count total punches.',
  'body strikes':
    'Body shots get less noise from the crowd, but they score as effective striking too.',
  'leg strikes':
    'Leg kicks score most when they change how the other fighter moves. Watch the stance, not just the kick.',
  knockdowns:
    'A knockdown is the clearest sign of damage in a round. Judges weigh damage before activity.',
  takedowns:
    'A takedown scores for what it leads to. After it lands, ask what the fighter on top did with the position.',
  'control time':
    'Holding someone down matters most when it leads to strikes or submission threats. Judges look at that first.',
  'submissions and reversals':
    'A submission try counts when it puts the other fighter in real danger, even if they escape.',
  'non-significant strikes':
    'Small shots in the clinch and on the ground add up when nothing bigger happens in the round.',
};

/** What to look for in the next fight, taken from what moved our AI judge most in this one. */
export function lesson(fight: Fight): string | null {
  const focus = decidingRound(fight);
  const rounds = focus ? fight.rounds.filter((r) => r.number === focus) : fight.rounds;
  const tally = new Map<string, number>();
  for (const round of rounds) {
    round.ai?.factors.forEach((factor, i) =>
      tally.set(factor, (tally.get(factor) ?? 0) + (i === 0 ? 2 : 1)),
    );
  }
  const [top] = [...tally.entries()].sort((x, y) => y[1] - x[1]);
  return top ? (FACTOR_LESSON[top[0]] ?? null) : null;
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
export function cardsNote(fight: Fight): string {
  const notes: string[] = [];
  const disputed = disputedRounds(fight);
  if (!fight.ai)
    notes.push(
      "Our AI judge didn't score this fight. It needs complete stats and five-minute rounds under today's rules.",
    );
  if (fight.scorecards.length === 0) {
    notes.push(
      wentToCards(fight.method)
        ? "We couldn't confirm the official round scores, so only our card is here."
        : 'There is no public official card for this fight, so only ours is here.',
    );
  } else if (disputed.length > 0) {
    notes.push(
      `The judges disagreed on ${disputed.length === 1 ? 'round' : 'rounds'} ${list(disputed.map(String))}.`,
    );
  } else {
    notes.push('The judges agreed on who won every round.');
  }
  const short = names(fight.fighters);
  for (const d of fight.deductions) {
    notes.push(
      `The referee took ${d.points === 1 ? 'a point' : `${d.points} points`} from ${short[d.corner]} in round ${d.round}${fight.rounds[d.round - 1]?.ai ? ', and every card here includes it' : ''}.`,
    );
  }
  return notes.join(' ');
}
