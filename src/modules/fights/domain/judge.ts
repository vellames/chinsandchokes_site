import type { Corner, FightSummary, ScorePair } from './fight';
import { leader } from './scoring';

export interface JudgeRef {
  readonly slug: string;
  readonly name: string;
}

/** One round on the official cards: who each judge gave it to, and who our AI judge did. */
export interface JudgedRound {
  readonly fightId: string;
  readonly round: number;
  /** Day of the event, `YYYY-MM-DD`. */
  readonly date: string;
  /** Before the referee's point deductions. A null winner is a round the judge scored even. */
  readonly picks: readonly { readonly judge: JudgeRef; readonly winner: Corner | null }[];
  /** Null when our AI judge didn't score the round. */
  readonly ai: Corner | null;
}

/** `same` out of `total` comparisons. */
export interface Share {
  readonly same: number;
  readonly total: number;
}

/** What the cards of one judge add up to. */
export interface JudgeTally {
  readonly judge: JudgeRef;
  readonly fights: number;
  readonly rounds: number;
  /** Same round winner as another official judge, counted once for each other judge of the round. */
  readonly peers: Share;
  /** Same round winner as our AI judge, on the rounds it scored. */
  readonly ai: Share;
  /** `same` is the rounds where the other two agreed and this judge picked someone else, out of the rounds with three cards. */
  readonly alone: Share;
  /** First and last day on the cards we have, `YYYY-MM-DD`. */
  readonly first: string;
  readonly last: string;
}

/** A judge's total on a fight where the cards didn't all name the same winner. */
export interface SplitCard {
  readonly fight: FightSummary;
  readonly card: ScorePair;
}

type Counting = {
  judge: JudgeRef;
  fights: Set<string>;
  rounds: number;
  peers: [number, number];
  ai: [number, number];
  alone: [number, number];
  first: string;
  last: string;
};

/** One tally per judge: who scored the most fights first, then by name. */
export function tally(rounds: readonly JudgedRound[]): JudgeTally[] {
  const judges = new Map<string, Counting>();
  for (const { fightId, date, picks, ai } of rounds) {
    for (const mine of picks) {
      const counting = judges.get(mine.judge.slug) ?? start(mine.judge, date);
      judges.set(mine.judge.slug, counting);
      const others = picks.filter((pick) => pick !== mine);
      const same = others.filter((pick) => pick.winner === mine.winner).length;
      counting.fights.add(fightId);
      counting.rounds += 1;
      counting.peers[0] += same;
      counting.peers[1] += others.length;
      if (ai) add(counting.ai, mine.winner === ai);
      if (others.length === 2) {
        add(counting.alone, same === 0 && others[0]?.winner === others[1]?.winner);
      }
      if (date < counting.first) counting.first = date;
      if (date > counting.last) counting.last = date;
    }
  }
  return [...judges.values()]
    .map(({ fights, peers, ai, alone, ...rest }) => ({
      ...rest,
      fights: fights.size,
      peers: share(peers),
      ai: share(ai),
      alone: share(alone),
    }))
    .sort((x, y) => y.fights - x.fights || x.judge.name.localeCompare(y.judge.name));
}

const start = (judge: JudgeRef, date: string): Counting => ({
  judge,
  fights: new Set(),
  rounds: 0,
  peers: [0, 0],
  ai: [0, 0],
  alone: [0, 0],
  first: date,
  last: date,
});

function add(count: [number, number], same: boolean) {
  count[0] += same ? 1 : 0;
  count[1] += 1;
}

const share = ([same, total]: [number, number]): Share => ({ same, total });

/** Every judge together: the number a single judge is measured against. */
export function field(tallies: readonly JudgeTally[]): Pick<JudgeTally, 'peers' | 'ai' | 'alone'> {
  const sum = (key: 'peers' | 'ai' | 'alone'): Share => ({
    same: tallies.reduce((total, t) => total + t[key].same, 0),
    total: tallies.reduce((total, t) => total + t[key].total, 0),
  });
  return { peers: sum('peers'), ai: sum('ai'), alone: sum('alone') };
}

/** With one decimal place; null when there was nothing to compare. */
export function percent({ same, total }: Share): number | null {
  return total > 0 ? Math.round((1000 * same) / total) / 10 : null;
}

/** Who a card had ahead, next to who got the win. */
export function side(winner: Corner, card: ScorePair): 'winner' | 'loser' | 'draw' {
  const ahead = leader(card);
  if (!ahead) return 'draw';
  return ahead === winner ? 'winner' : 'loser';
}
