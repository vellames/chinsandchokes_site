import type { FighterQuery, FightQuery, FightRepository } from "../application/fight-repository";
import type { FighterProfile } from "../domain/fighter";
import type { Corner, CornerStats, EventSummary, Fight, FighterRef, Round, Scorecard } from "../domain/fight";
import { isDecision, leader, wentToCards } from "../domain/scoring";

/** Test double for the FightRepository port. Fights are listed in the order given. */
export class InMemoryFightRepository implements FightRepository {
  constructor(
    private readonly fights: readonly Fight[] = [],
    private readonly fighters: readonly FighterProfile[] = [],
  ) {}

  async listEvents(): Promise<EventSummary[]> {
    const events = new Map<string, EventSummary>();
    for (const { event } of this.fights) {
      events.set(event.slug, { ...event, fightCount: (events.get(event.slug)?.fightCount ?? 0) + 1 });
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
      .filter((f) => !name || [f.fighters.a, f.fighters.b].some((x) => x.name.toLowerCase().includes(name.toLowerCase())))
      .filter((f) => {
        if (filter === "decisions") return wentToCards(f.method);
        if (filter === "finishes") return f.method === "ko_tko" || f.method === "submission";
        return filter === "all" || f.aiDisagrees;
      });
    return { items: items.slice(offset, offset + limit), total: items.length };
  }
  async findFight(event: string, slug: string) {
    return this.fights.find((f) => f.event.slug === event && f.slug === slug) ?? null;
  }
  async agreement() {
    const decisions = this.fights.filter((f) => isDecision(f.method) && f.ai);
    return { decisions: decisions.length, sameWinner: decisions.filter((f) => f.ai && leader(f.ai) === f.winner).length };
  }
  async findFighter(slug: string) {
    return this.fighters.find((f) => f.slug === slug) ?? null;
  }
  async searchFighters({ name, letter, limit, offset }: FighterQuery) {
    const items = this.fighters
      .filter((f) => (name ? f.name.toLowerCase().includes(name.toLowerCase()) : !letter || f.slug.startsWith(letter)))
      .sort((x, y) => x.slug.localeCompare(y.slug));
    return { items: items.slice(offset, offset + limit), total: items.length };
  }
  async listFighterIndex() {
    return this.fighters.map(({ slug }) => ({ slug, updatedAt: new Date("2026-05-10T00:00:00Z") }));
  }
  async listFightIndex() {
    return this.fights.map(({ slug, event, updatedAt }) => ({ eventSlug: event.slug, slug, updatedAt }));
  }
}

export const UFC = { slug: "ufc", shortName: "UFC" } as const;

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

export function aFighter(name: string, shortName = name.split(" ").at(-1) ?? name): FighterRef {
  return { name, shortName, slug: name.toLowerCase().replace(/[^a-z]+/g, "-"), photo: null };
}

export function aProfile(name: string, overrides: Partial<FighterProfile> = {}): FighterProfile {
  return {
    ...aFighter(name),
    nickname: null,
    country: null,
    record: null,
    birthDate: null,
    heightInches: null,
    reachInches: null,
    stance: null,
    team: null,
    fights: [],
    bouts: [],
    ...overrides,
  };
}

export function aRound(number: number, winner: Corner | null, stats: Partial<Record<Corner, Partial<CornerStats>>> = {}): Round {
  return {
    number,
    seconds: 300,
    groundSeconds: 0,
    stats: { a: { ...NO_STATS, ...stats.a }, b: { ...NO_STATS, ...stats.b } },
    takedowns: [],
    ai: winner && { winner, score: winner === "a" ? { a: 10, b: 9 } : { a: 9, b: 10 }, confidence: 0.8, factors: ["head strikes"] },
  };
}

/** aCard("Judge", "abb"): 10–9 rounds for the corner in each letter. */
export function aCard(judge: string, winners: string): Scorecard {
  return { judge, rounds: [...winners].map((w) => (w === "a" ? { a: 10, b: 9 } : { a: 9, b: 10 })) };
}

let sequence = 0;

/** A three-round split decision for fighter b that came down to round 3. */
export function aFight(overrides: Partial<Fight> = {}): Fight {
  sequence += 1;
  return {
    id: `fight-${sequence}`,
    slug: `fight-${sequence}`,
    event: { slug: "ufc-1", name: "UFC 1", date: "2026-05-09", venue: null, city: null, promotion: UFC },
    position: 1,
    weightClass: "Lightweight",
    isTitle: false,
    fighters: { a: aFighter("Ana Alves"), b: aFighter("Bia Braga") },
    method: "decision_split",
    methodDetail: null,
    winner: "b",
    endRound: 3,
    endSecond: 300,
    ai: { a: 29, b: 28 },
    aiDisagrees: true,
    scheduledRounds: 3,
    referee: null,
    deductions: [],
    rounds: [aRound(1, "a"), aRound(2, "b"), aRound(3, "a")],
    scorecards: [aCard("One", "abb"), aCard("Two", "abb"), aCard("Three", "aba")],
    headline: null,
    dek: null,
    updatedAt: new Date("2026-05-10T00:00:00Z"),
    ...overrides,
  };
}
