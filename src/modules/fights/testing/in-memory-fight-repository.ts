import type {
  FighterQuery,
  FightQuery,
  FightRepository,
} from '../application/ports/fight.repository';
import type { JudgedDecision } from '../domain/closest';
import type { StyleTotals } from '../domain/style';
import type { FighterCard } from '../domain/daily';
import type { TitleWin, YearLeader } from '../domain/era';
import type { FighterProfile } from '../domain/fighter';
import type { JudgedRound, SplitCard } from '../domain/judge';
import type { Outcome } from '../domain/numbers';
import type { Win } from '../domain/path';
import type { DayStanding, Whereabouts } from '../domain/time-machine';
import {
  type EloPeak,
  type EloStep,
  type FightElo,
  isWomens,
  type RankedFighter,
} from '../domain/rating';
import type {
  Corner,
  CornerStats,
  EventSummary,
  Fight,
  FighterRef,
  Round,
  Scorecard,
} from '../domain/fight';
import { isDecision, leader, roundWinner, total, wentToCards } from '../domain/scoring';

/** Test double for the FightRepository port. Fights are listed in the order given. */
export class InMemoryFightRepository implements FightRepository {
  constructor(
    private readonly fights: readonly Fight[] = [],
    private readonly fighters: readonly FighterProfile[] = [],
    private readonly ranked: readonly RankedFighter[] = [],
    /** Working these out takes the whole history, so a spec hands them over ready. */
    private readonly standings: readonly YearLeader[] = [],
    private readonly dayStandings: readonly (DayStanding & { readonly division: string })[] = [],
  ) {}

  async listStandingsOn(days: readonly string[], division: string, places: number | null) {
    return this.dayStandings
      .filter((s) => days.includes(s.day) && s.division === division)
      .filter((s) => s.place <= (places ?? Infinity))
      .sort((x, y) => x.day.localeCompare(y.day) || x.place - y.place);
  }
  async listWhereabouts(slugs: readonly string[]): Promise<Whereabouts[]> {
    return this.fighters
      .filter((f) => slugs.includes(f.slug))
      .map(({ slug, rating, fights }) => ({
        slug,
        division: rating?.division ?? null,
        rank: rating?.divisionRank ?? null,
        retired: rating?.retired ?? false,
        lastFight: fights[0]?.fight.event.date ?? null,
      }));
  }
  /** Set by the specs: the totals of each round don't come with the fights of this double. */
  styles: readonly StyleTotals[] = [];
  async listStyles() {
    return this.styles;
  }
  async listFighterCards() {
    const cards = this.fighters.flatMap((f): FighterCard[] => {
      const [last] = f.fights;
      const first = f.fights.at(-1);
      if (!last || !first) return [];
      return [
        {
          fighter: f,
          division: last.fight.weightClass,
          stance: f.stance,
          born: f.birthDate ? Number(f.birthDate.slice(0, 4)) : null,
          debut: Number(first.fight.event.date.slice(0, 4)),
          best: f.fights.reduce<number | null>(
            (best, { elo }) => (elo ? Math.max(best ?? 0, elo.after) : best),
            null,
          ),
          wins: f.fights.filter(({ fight, corner }) => fight.winner === corner).length,
          fights: f.fights.length,
        },
      ];
    });
    return { promotion: 'UFC', cards };
  }
  async listJudgedDecisions(): Promise<JudgedDecision[]> {
    return this.fights
      .filter((f) => isDecision(f.method) && f.scorecards.length > 0)
      .map(({ id, event, weightClass, isTitle, rounds, scorecards, deductions }) => ({
        fightId: id,
        date: event.date,
        division: weightClass,
        isTitle,
        rounds: rounds.map(({ number, ai }) => ({
          picks: scorecards.flatMap(({ rounds: scores }) => {
            const score = scores[number - 1];
            return score ? [roundWinner(score, number, deductions)] : [];
          }),
          confidence: ai?.confidence ?? null,
        })),
      }));
  }
  async listWins(): Promise<Win[]> {
    return this.fights.flatMap(({ id, event, winner, fighters }) =>
      winner
        ? [
            {
              fightId: id,
              date: event.date,
              winner: fighters[winner].slug,
              loser: fighters[winner === 'a' ? 'b' : 'a'].slug,
            },
          ]
        : [],
    );
  }
  async listFightsById(ids: readonly string[]) {
    return ids.flatMap((id) => this.fights.find((f) => f.id === id) ?? []);
  }

  async listYearStandings(): Promise<YearLeader[]> {
    return [...this.standings];
  }
  async listTitleWins(): Promise<TitleWin[]> {
    return this.fights.flatMap(({ isTitle, winner, weightClass, event, fighters }) =>
      isTitle && winner
        ? [{ date: event.date, division: weightClass, fighter: fighters[winner] }]
        : [],
    );
  }

  async listEvents(): Promise<EventSummary[]> {
    const events = new Map<string, EventSummary>();
    for (const { event } of this.fights) {
      events.set(event.slug, {
        ...event,
        fightCount: (events.get(event.slug)?.fightCount ?? 0) + 1,
      });
    }
    return [...events.values()].sort((x, y) => y.date.localeCompare(x.date));
  }
  async findEvent(slug: string) {
    return (await this.listEvents()).find((e) => e.slug === slug) ?? null;
  }
  async listEventFights(slug: string) {
    return this.fights.filter((f) => f.event.slug === slug);
  }
  async search({ name, filter, limit, offset }: FightQuery) {
    const items = this.fights
      .filter(
        (f) =>
          !name ||
          [f.fighters.a, f.fighters.b].some((x) =>
            x.name.toLowerCase().includes(name.toLowerCase()),
          ),
      )
      .filter((f) => {
        if (filter === 'decisions') return wentToCards(f.method);
        if (filter === 'finishes') return f.method === 'ko_tko' || f.method === 'submission';
        return filter === 'all' || f.aiDisagrees;
      });
    return { items: items.slice(offset, offset + limit), total: items.length };
  }
  async findFight(event: string, slug: string) {
    return this.fights.find((f) => f.event.slug === event && f.slug === slug) ?? null;
  }
  async agreement() {
    const decisions = this.fights.filter((f) => isDecision(f.method) && f.ai);
    return {
      decisions: decisions.length,
      sameWinner: decisions.filter((f) => f.ai && leader(f.ai) === f.winner).length,
    };
  }
  async findFighter(slug: string) {
    return this.fighters.find((f) => f.slug === slug) ?? null;
  }
  async searchFighters({ name, letter, limit, offset }: FighterQuery) {
    const items = this.fighters
      .filter((f) =>
        name
          ? f.name.toLowerCase().includes(name.toLowerCase())
          : !letter || f.slug.startsWith(letter),
      )
      .sort((x, y) => x.slug.localeCompare(y.slug));
    return { items: items.slice(offset, offset + limit), total: items.length };
  }
  async listRanked() {
    return this.ranked.length > 0 ? { asOf: '2026-12-12', fighters: [...this.ranked] } : null;
  }
  async listPeaks(limit: number): Promise<EloPeak[]> {
    const best = this.sides().sort((x, y) => y.elo - x.elo);
    return best
      .filter((s, i) => best.findIndex((t) => t.fighter.slug === s.fighter.slug) === i)
      .slice(0, limit);
  }
  async listEloSteps(slugs: readonly string[], since: string): Promise<EloStep[]> {
    return [...this.fights]
      .filter((fight) => fight.event.date >= since)
      .sort((x, y) => x.event.date.localeCompare(y.event.date))
      .flatMap(({ elo, fighters }) =>
        (['a', 'b'] as const).flatMap((corner) => {
          const side = elo?.sides[corner];
          const { slug } = fighters[corner];
          return side && slugs.includes(slug)
            ? [{ slug, before: side.before, after: side.after }]
            : [];
        }),
      );
  }
  async listPeaksOf(slugs: readonly string[]): Promise<EloPeak[]> {
    return (await this.listPeaks(Infinity)).filter((p) => slugs.includes(p.fighter.slug));
  }
  private sides(): EloPeak[] {
    return this.fights.flatMap(({ elo, fighters, event }) =>
      (['a', 'b'] as const).flatMap((corner) => {
        const side = elo?.sides[corner];
        return side
          ? [
              {
                fighter: fighters[corner],
                elo: side.after,
                date: event.date,
                eventName: event.name,
              },
            ]
          : [];
      }),
    );
  }
  async listYearLeaders(): Promise<EloPeak[]> {
    const year = (s: EloPeak) => s.date.slice(0, 4);
    const last = this.sides().filter(
      (s, _, all) =>
        !all.some(
          (t) => t.fighter.slug === s.fighter.slug && year(t) === year(s) && t.date > s.date,
        ),
    );
    return last
      .filter((s) => !last.some((t) => year(t) === year(s) && t.elo > s.elo))
      .sort((x, y) => y.date.localeCompare(x.date));
  }
  async listUpsets(limit: number, nights: number) {
    const gap = ({ winner, elo }: Fight) => {
      const [mine, theirs] =
        winner && elo ? [elo.sides[winner], elo.sides[winner === 'a' ? 'b' : 'a']] : [null, null];
      return mine && theirs && mine.number > nights && theirs.number > nights
        ? theirs.before - mine.before
        : 0;
    };
    return this.fights
      .filter((f) => gap(f) > 0)
      .sort((x, y) => gap(y) - gap(x))
      .slice(0, limit);
  }
  async listOutcomes(): Promise<Outcome[]> {
    return this.fights.map(({ event, weightClass, method, winner, elo }) => {
      const { a, b } = elo?.sides ?? { a: null, b: null };
      return { date: event.date, weightClass, method, winner, elo: a && b ? { a, b } : null };
    });
  }
  async listJudgedRounds(): Promise<JudgedRound[]> {
    return this.fights.flatMap(({ id, event, rounds, scorecards, deductions }) =>
      rounds.flatMap(({ number, ai }) => {
        const picks = scorecards.flatMap(({ judge, rounds: scores }) => {
          const score = scores[number - 1];
          return score
            ? [{ judge: aJudge(judge), winner: roundWinner(score, number, deductions) }]
            : [];
        });
        return picks.length > 0
          ? [{ fightId: id, round: number, date: event.date, picks, ai: ai?.winner ?? null }]
          : [];
      }),
    );
  }
  async listSplitCardsOf(judgeSlug: string): Promise<SplitCard[]> {
    return this.fights
      .filter((f) => f.method === 'decision_split' || f.method === 'decision_majority')
      .flatMap((fight) =>
        fight.scorecards
          .filter((card) => aJudge(card.judge).slug === judgeSlug)
          .map((card) => ({ fight, card: total(card) })),
      )
      .sort((x, y) => y.fight.event.date.localeCompare(x.fight.event.date));
  }
  async listRoster() {
    const peaks = new Map(
      (await this.listPeaks(Infinity)).map(({ fighter, ...peak }) => [fighter.slug, peak]),
    );
    return this.fighters.map(({ slug, name, shortName, country, photo, team, rating }) => ({
      slug,
      name,
      shortName,
      country,
      photo,
      team,
      women: isWomens(rating?.division ?? ''),
      peak: peaks.get(slug) ?? null,
    }));
  }
  async listGyms() {
    return this.fighters.map(({ slug, gyms }) => ({ slug, gyms }));
  }
  async listFightsOf(slugs: readonly string[]) {
    return this.fights.filter(
      (f) => slugs.includes(f.fighters.a.slug) || slugs.includes(f.fighters.b.slug),
    );
  }
  async listFighterIndex() {
    return this.fighters.map(({ slug, name, shortName, country, photo }) => ({
      slug,
      name,
      shortName,
      country,
      photo,
      updatedAt: new Date('2026-05-10T00:00:00Z'),
    }));
  }
  async listFightIndex() {
    return this.fights.map(({ slug, event, updatedAt }) => ({
      eventSlug: event.slug,
      slug,
      updatedAt,
    }));
  }
}

export const UFC = { slug: 'ufc', shortName: 'UFC' } as const;

const NO_STATS: CornerStats = {
  knockdowns: 0,
  significantLanded: 0,
  significantAttempted: 0,
  headLanded: 0,
  bodyLanded: 0,
  legLanded: 0,
  takedownsLanded: 0,
  takedownsAttempted: 0,
  submissionAttempts: 0,
  controlSeconds: 0,
};

/** The judge of aCard(name, ...). */
export function aJudge(name: string) {
  return { slug: name.toLowerCase().replace(/[^a-z]+/g, '-'), name };
}

export function aFighter(name: string, shortName = name.split(' ').at(-1) ?? name): FighterRef {
  return {
    name,
    shortName,
    slug: name.toLowerCase().replace(/[^a-z]+/g, '-'),
    country: null,
    photo: null,
  };
}

export function aProfile(name: string, overrides: Partial<FighterProfile> = {}): FighterProfile {
  return {
    ...aFighter(name),
    nickname: null,
    record: null,
    birthDate: null,
    heightInches: null,
    reachInches: null,
    stance: null,
    team: null,
    gyms: [],
    rating: null,
    official: [],
    fights: [],
    bouts: [],
    ...overrides,
  };
}

export function aRanked(name: string, overrides: Partial<RankedFighter> = {}): RankedFighter {
  return {
    fighter: aFighter(name),
    elo: 2000,
    division: 'Lightweight',
    divisionRank: 1,
    poundForPoundRank: 1,
    lastFight: null,
    official: [],
    ...overrides,
  };
}

/** anElo([before, after] of corner a, [before, after] of corner b). */
export function anElo(
  a: [number, number],
  b: [number, number],
  why: Partial<NonNullable<FightElo['why']>> = {},
  number = 10,
): FightElo {
  const side = ([before, after]: [number, number]) => ({ before, after, number });
  return {
    sides: { a: side(a), b: side(b) },
    why: { weight: 50, winnerAhead: null, passed: false, ...why },
  };
}

export function aRound(
  number: number,
  winner: Corner | null,
  stats: Partial<Record<Corner, Partial<CornerStats>>> = {},
): Round {
  return {
    number,
    seconds: 300,
    groundSeconds: 0,
    stats: { a: { ...NO_STATS, ...stats.a }, b: { ...NO_STATS, ...stats.b } },
    takedowns: [],
    ai: winner && {
      winner,
      score: winner === 'a' ? { a: 10, b: 9 } : { a: 9, b: 10 },
      confidence: 0.8,
      factors: ['head strikes'],
    },
  };
}

/** aCard("Judge", "abb"): 10–9 rounds for the corner in each letter. */
export function aCard(judge: string, winners: string): Scorecard {
  return {
    judge,
    rounds: [...winners].map((w) => (w === 'a' ? { a: 10, b: 9 } : { a: 9, b: 10 })),
  };
}

let sequence = 0;

/** A three-round split decision for fighter b that came down to round 3. */
export function aFight(overrides: Partial<Fight> = {}): Fight {
  sequence += 1;
  return {
    id: `fight-${sequence}`,
    slug: `fight-${sequence}`,
    event: {
      slug: 'ufc-1',
      name: 'UFC 1',
      date: '2026-05-09',
      venue: null,
      city: null,
      promotion: UFC,
    },
    position: 1,
    weightClass: 'Lightweight',
    isTitle: false,
    fighters: { a: aFighter('Ana Alves'), b: aFighter('Bia Braga') },
    method: 'decision_split',
    methodDetail: null,
    winner: 'b',
    endRound: 3,
    endSecond: 300,
    ai: { a: 29, b: 28 },
    aiDisagrees: true,
    elo: null,
    teams: { a: [], b: [] },
    scheduledRounds: 3,
    referee: null,
    deductions: [],
    rounds: [aRound(1, 'a'), aRound(2, 'b'), aRound(3, 'a')],
    scorecards: [aCard('One', 'abb'), aCard('Two', 'abb'), aCard('Three', 'aba')],
    headline: null,
    dek: null,
    updatedAt: new Date('2026-05-10T00:00:00Z'),
    ...overrides,
  };
}
