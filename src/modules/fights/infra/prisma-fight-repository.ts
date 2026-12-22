import type { Prisma, PrismaClient } from "@/generated/prisma/client";
import type { FightQuery, FightRepository } from "../application/fight-repository";
import type { EventRef, Fight, FighterRef, FightSummary, Round, Scorecard } from "../domain/fight";
import { deductionsSchema, statsSchema, takedownsSchema } from "../domain/round-json";

const eventSelect = { slug: true, name: true, date: true, venue: true, city: true } satisfies Prisma.FightEventSelect;

const fighterSelect = {
  name: true,
  shortName: true,
  slug: true,
  photoUrl: true,
  photoAuthor: true,
  photoLicense: true,
  photoLicenseUrl: true,
  photoSourceUrl: true,
} satisfies Prisma.FighterSelect;

const summarySelect = {
  id: true,
  slug: true,
  event: { select: eventSelect },
  weightClass: true,
  isTitle: true,
  fighterA: { select: fighterSelect },
  fighterB: { select: fighterSelect },
  method: true,
  methodDetail: true,
  winner: true,
  endRound: true,
  endSecond: true,
  aiTotalA: true,
  aiTotalB: true,
  aiDisagrees: true,
} satisfies Prisma.FightSelect;

const fightSelect = {
  ...summarySelect,
  scheduledRounds: true,
  referee: true,
  deductions: true,
  headline: true,
  dek: true,
  updatedAt: true,
  rounds: { orderBy: { number: "asc" } },
  scores: { select: { round: true, scoreA: true, scoreB: true, judge: { select: { name: true } } }, orderBy: { round: "asc" } },
} satisfies Prisma.FightSelect;

type EventRow = Prisma.FightEventGetPayload<{ select: typeof eventSelect }>;
type FighterRow = Prisma.FighterGetPayload<{ select: typeof fighterSelect }>;
type SummaryRow = Prisma.FightGetPayload<{ select: typeof summarySelect }>;
type FightRow = Prisma.FightGetPayload<{ select: typeof fightSelect }>;

const DECISIONS = ["decision_unanimous", "decision_split", "decision_majority"] as const;
const newestFirst = [{ event: { date: "desc" } }, { position: "asc" }] satisfies Prisma.FightOrderByWithRelationInput[];

/** Adapter: FightRepository on Postgres through Prisma. */
export class PrismaFightRepository implements FightRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async listEvents() {
    const rows = await this.prisma.fightEvent.findMany({
      where: { fights: { some: {} } },
      orderBy: [{ date: "desc" }, { slug: "asc" }],
      select: { ...eventSelect, _count: { select: { fights: true } } },
    });
    return rows.map((row) => ({ ...toEvent(row), fightCount: row._count.fights }));
  }

  async listEventFights(eventSlug: string) {
    const rows = await this.prisma.fight.findMany({
      where: { event: { slug: eventSlug } },
      orderBy: { position: "asc" },
      select: summarySelect,
    });
    return rows.map(toSummary);
  }

  async search({ name, filter, limit, offset }: FightQuery) {
    const where: Prisma.FightWhereInput = { AND: [filterWhere(filter), ...(name ? [nameWhere(name)] : [])] };
    const [rows, total] = await Promise.all([
      this.prisma.fight.findMany({ where, orderBy: newestFirst, skip: offset, take: limit, select: summarySelect }),
      this.prisma.fight.count({ where }),
    ]);
    return { items: rows.map(toSummary), total };
  }

  async findFight(eventSlug: string, fightSlug: string) {
    const row = await this.prisma.fight.findFirst({
      where: { slug: fightSlug, event: { slug: eventSlug } },
      select: fightSelect,
    });
    return row ? toFight(row) : null;
  }

  async agreement() {
    // Prisma can't compare two columns with a rule in between, so the counts are done here.
    const rows = await this.prisma.fight.findMany({
      where: { method: { in: [...DECISIONS] }, aiTotalA: { not: null }, aiTotalB: { not: null } },
      select: { winner: true, aiTotalA: true, aiTotalB: true },
    });
    const same = rows.filter((r) => Math.sign((r.aiTotalA ?? 0) - (r.aiTotalB ?? 0)) === (r.winner === "a" ? 1 : -1));
    return { decisions: rows.length, sameWinner: same.length };
  }

  async listFightIndex() {
    const rows = await this.prisma.fight.findMany({
      orderBy: newestFirst,
      select: { slug: true, updatedAt: true, event: { select: { slug: true } } },
    });
    return rows.map(({ slug, updatedAt, event }) => ({ eventSlug: event.slug, slug, updatedAt }));
  }
}

function filterWhere(filter: FightQuery["filter"]): Prisma.FightWhereInput {
  switch (filter) {
    case "all":
      return {};
    case "decisions":
      return { method: { in: [...DECISIONS, "draw"] } };
    case "finishes":
      return { method: { in: ["ko_tko", "submission"] } };
    case "disagreed":
      return { aiDisagrees: true };
  }
}

/** Fighter slugs have no accents, so "prochazka" also finds "Procházka". */
function nameWhere(name: string): Prisma.FightWhereInput {
  const slug = name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’.]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const matches: Prisma.FighterWhereInput = {
    OR: [{ name: { contains: name, mode: "insensitive" } }, ...(slug ? [{ slug: { contains: slug } }] : [])],
  };
  return { OR: [{ fighterA: matches }, { fighterB: matches }] };
}

function toEvent(row: EventRow): EventRef {
  return { slug: row.slug, name: row.name, date: row.date.toISOString().slice(0, 10), venue: row.venue, city: row.city };
}

function toFighter(row: FighterRow): FighterRef {
  const { photoUrl: url, photoAuthor: author, photoLicense: license, photoLicenseUrl: licenseUrl, photoSourceUrl: sourceUrl } = row;
  const photo = url && author && license && sourceUrl ? { url, author, license, licenseUrl, sourceUrl } : null;
  return { name: row.name, shortName: row.shortName, slug: row.slug, photo };
}

function toSummary(row: SummaryRow): FightSummary {
  return {
    id: row.id,
    slug: row.slug,
    event: toEvent(row.event),
    weightClass: row.weightClass,
    isTitle: row.isTitle,
    fighters: { a: toFighter(row.fighterA), b: toFighter(row.fighterB) },
    method: row.method,
    methodDetail: row.methodDetail,
    winner: row.winner,
    endRound: row.endRound,
    endSecond: row.endSecond,
    ai: row.aiTotalA !== null && row.aiTotalB !== null ? { a: row.aiTotalA, b: row.aiTotalB } : null,
    aiDisagrees: row.aiDisagrees,
  };
}

function toFight(row: FightRow): Fight {
  return {
    ...toSummary(row),
    scheduledRounds: row.scheduledRounds,
    referee: row.referee,
    deductions: deductionsSchema.parse(row.deductions),
    rounds: row.rounds.map(toRound),
    scorecards: toScorecards(row.scores),
    headline: row.headline,
    dek: row.dek,
    updatedAt: row.updatedAt,
  };
}

function toRound(row: FightRow["rounds"][number]): Round {
  return {
    number: row.number,
    seconds: row.seconds,
    groundSeconds: row.groundSeconds,
    stats: statsSchema.parse(row.stats),
    takedowns: row.takedowns === null ? null : takedownsSchema.parse(row.takedowns),
    ai:
      row.aiConfidence !== null && row.aiScoreA !== null && row.aiScoreB !== null
        ? {
            winner: row.aiWinner,
            score: { a: row.aiScoreA, b: row.aiScoreB },
            confidence: row.aiConfidence,
            factors: row.aiFactors,
          }
        : null,
  };
}

/** Rows arrive in round order; judges are listed by name so the table never reshuffles. */
function toScorecards(scores: FightRow["scores"]): Scorecard[] {
  const byJudge = new Map<string, { a: number; b: number }[]>();
  for (const { judge, scoreA, scoreB } of scores) {
    const rounds = byJudge.get(judge.name) ?? [];
    rounds.push({ a: scoreA, b: scoreB });
    byJudge.set(judge.name, rounds);
  }
  return [...byJudge].map(([judge, rounds]) => ({ judge, rounds })).sort((x, y) => x.judge.localeCompare(y.judge));
}
