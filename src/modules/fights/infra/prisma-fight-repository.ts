import type { Prisma, PrismaClient } from '@/generated/prisma/client';
import type {
  FighterQuery,
  FightQuery,
  FightRepository,
} from '../application/ports/fight.repository';
import type { JudgedDecision } from '../domain/closest';
import type { FighterCard } from '../domain/daily';
import { lastName } from '../domain/last-name';
import type { FighterProfile, FighterSummary } from '../domain/fighter';
import type {
  EventRef,
  Fight,
  FighterRef,
  FightSummary,
  Round,
  Scorecard,
  ScorePair,
} from '../domain/fight';
import { gymsSchema, stints, teamsOn } from '../domain/gym';
import type { JudgedRound, SplitCard } from '../domain/judge';
import type { Outcome } from '../domain/numbers';
import type { Win } from '../domain/path';
import { type FightElo, isWomens } from '../domain/rating';
import { deductionsSchema, statsSchema, takedownsSchema } from '../domain/round-json';
import type { StyleTotals } from '../domain/style';
import { roundWinner } from '../domain/scoring';
import type { Whereabouts } from '../domain/time-machine';

const eventSelect = {
  slug: true,
  name: true,
  date: true,
  venue: true,
  city: true,
  promotion: { select: { slug: true, shortName: true } },
} satisfies Prisma.FightEventSelect;

const fighterSelect = {
  name: true,
  shortName: true,
  slug: true,
  country: true,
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
  position: true,
  weightClass: true,
  isTitle: true,
  fighterAId: true,
  fighterBId: true,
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
  ratingChanges: {
    select: {
      fighterId: true,
      before: true,
      after: true,
      number: true,
      weight: true,
      winnerAhead: true,
      passed: true,
    },
  },
} satisfies Prisma.FightSelect;

const fightSelect = {
  ...summarySelect,
  fighterA: { select: { ...fighterSelect, gyms: true } },
  fighterB: { select: { ...fighterSelect, gyms: true } },
  scheduledRounds: true,
  referee: true,
  deductions: true,
  headline: true,
  dek: true,
  updatedAt: true,
  rounds: { orderBy: { number: 'asc' } },
  scores: {
    select: {
      round: true,
      scoreA: true,
      scoreB: true,
      judge: { select: { name: true, slug: true } },
    },
    orderBy: { round: 'asc' },
  },
} satisfies Prisma.FightSelect;

const fighterSummarySelect = {
  ...fighterSelect,
  nickname: true,
  recordWins: true,
  recordLosses: true,
  recordDraws: true,
  recordNoContests: true,
  recordDate: true,
} satisfies Prisma.FighterSelect;

const ratingSelect = {
  elo: true,
  asOf: true,
  active: true,
  retired: true,
  division: true,
  divisionRank: true,
  poundForPoundRank: true,
} satisfies Prisma.FighterRatingSelect;

const officialSelect = {
  division: true,
  rank: true,
  asOf: true,
} satisfies Prisma.OfficialRankSelect;

const analysedSelect = {
  ...summarySelect,
  rounds: { select: { seconds: true, stats: true } },
} satisfies Prisma.FightSelect;

const profileSelect = {
  ...fighterSummarySelect,
  birthDate: true,
  heightInches: true,
  reachInches: true,
  stance: true,
  team: true,
  gyms: true,
  rating: { select: ratingSelect },
  officialRanks: { select: officialSelect },
  fightsAsA: { select: analysedSelect },
  fightsAsB: { select: analysedSelect },
  careerBouts: { orderBy: { date: 'desc' }, include: { opponent: { select: fighterSelect } } },
} satisfies Prisma.FighterSelect;

type FighterSummaryRow = Prisma.FighterGetPayload<{ select: typeof fighterSummarySelect }>;
type ProfileRow = Prisma.FighterGetPayload<{ select: typeof profileSelect }>;
type EventRow = Prisma.FightEventGetPayload<{ select: typeof eventSelect }>;
type FighterRow = Prisma.FighterGetPayload<{ select: typeof fighterSelect }>;
type SummaryRow = Prisma.FightGetPayload<{ select: typeof summarySelect }>;
type FightRow = Prisma.FightGetPayload<{ select: typeof fightSelect }>;

const DECISIONS = ['decision_unanimous', 'decision_split', 'decision_majority'] as const;
const newestFirst = [
  { event: { date: 'desc' } },
  { position: 'asc' },
] satisfies Prisma.FightOrderByWithRelationInput[];

const peakSelect = {
  fighterId: true,
  after: true,
  fighter: { select: fighterSelect },
  fight: { select: { event: { select: { name: true, date: true } } } },
} satisfies Prisma.RatingChangeSelect;

const toPeak = ({
  fighter,
  after,
  fight,
}: Prisma.RatingChangeGetPayload<{ select: typeof peakSelect }>) => ({
  fighter: toFighter(fighter),
  elo: after,
  date: toDay(fight.event.date),
  eventName: fight.event.name,
});

/** Adapter: FightRepository on Postgres through Prisma. */
export class PrismaFightRepository implements FightRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async listEvents() {
    const rows = await this.prisma.fightEvent.findMany({
      where: { fights: { some: {} } },
      orderBy: [{ date: 'desc' }, { slug: 'asc' }],
      select: { ...eventSelect, _count: { select: { fights: true } } },
    });
    return rows.map((row) => ({ ...toEvent(row), fightCount: row._count.fights }));
  }

  async findEvent(slug: string) {
    const row = await this.prisma.fightEvent.findUnique({
      where: { slug },
      select: { ...eventSelect, _count: { select: { fights: true } } },
    });
    return row && row._count.fights > 0 ? { ...toEvent(row), fightCount: row._count.fights } : null;
  }

  async listEventFights(eventSlug: string) {
    const rows = await this.prisma.fight.findMany({
      where: { event: { slug: eventSlug } },
      orderBy: { position: 'asc' },
      select: summarySelect,
    });
    return rows.map(toSummary);
  }

  async search({ name, filter, limit, offset }: FightQuery) {
    const where: Prisma.FightWhereInput = {
      AND: [filterWhere(filter), ...(name ? [nameWhere(name)] : [])],
    };
    const [rows, total] = await Promise.all([
      this.prisma.fight.findMany({
        where,
        orderBy: newestFirst,
        skip: offset,
        take: limit,
        select: summarySelect,
      }),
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
    const scored: Prisma.FightWhereInput = {
      method: { in: [...DECISIONS] },
      aiTotalA: { not: null },
    };
    const [decisions, other, even] = await Promise.all([
      this.prisma.fight.count({ where: scored }),
      this.prisma.fight.count({ where: { ...scored, aiDisagrees: true } }),
      this.prisma.fight.count({
        where: { ...scored, aiTotalB: { equals: this.prisma.fight.fields.aiTotalA } },
      }),
    ]);
    return { decisions, sameWinner: decisions - other - even };
  }

  async findFighter(slug: string) {
    const row = await this.prisma.fighter.findUnique({ where: { slug }, select: profileSelect });
    return row && toProfile(row);
  }

  async searchFighters({ name, letter, limit, offset }: FighterQuery) {
    const where: Prisma.FighterWhereInput = name
      ? fighterWhere(name)
      : letter
        ? { slug: { startsWith: letter } }
        : {};
    const [rows, total] = await Promise.all([
      this.prisma.fighter.findMany({
        where,
        orderBy: { slug: 'asc' },
        skip: offset,
        take: limit,
        select: fighterSummarySelect,
      }),
      this.prisma.fighter.count({ where }),
    ]);
    return { items: rows.map(toFighterSummary), total };
  }

  async listRanked() {
    const rows = await this.prisma.fighterRating.findMany({
      where: { divisionRank: { not: null } },
      select: {
        ...ratingSelect,
        fighter: {
          select: {
            ...fighterSelect,
            officialRanks: { select: officialSelect },
            ratingChanges: {
              orderBy: { fight: { event: { date: 'desc' } } },
              take: 1,
              select: {
                before: true,
                after: true,
                fight: { select: { event: { select: { date: true } } } },
              },
            },
          },
        },
      },
    });
    const asOf = rows[0] && toDay(rows[0].asOf);
    if (!asOf) return null;
    const fighters = rows.flatMap(({ fighter, elo, division, divisionRank, poundForPoundRank }) => {
      const last = fighter.ratingChanges[0];
      if (division === null || divisionRank === null || poundForPoundRank === null) return [];
      const lastFight = last
        ? { date: toDay(last.fight.event.date), change: { before: last.before, after: last.after } }
        : null;
      return [
        {
          fighter: toFighter(fighter),
          elo,
          division,
          divisionRank,
          poundForPoundRank,
          lastFight,
          official: fighter.officialRanks.map(toOfficial),
        },
      ];
    });
    return { asOf, fighters };
  }

  async listPeaks(limit: number) {
    const best = await this.prisma.ratingChange.groupBy({
      by: ['fighterId'],
      _max: { after: true },
      orderBy: { _max: { after: 'desc' } },
      take: limit,
    });
    const rows = await this.prisma.ratingChange.findMany({
      where: { OR: best.map(({ fighterId, _max }) => ({ fighterId, after: _max.after ?? 0 })) },
      orderBy: [{ after: 'desc' }, { number: 'asc' }],
      select: peakSelect,
    });
    return rows
      .filter((row, i) => rows.findIndex((r) => r.fighterId === row.fighterId) === i)
      .map(toPeak);
  }

  async listEloSteps(slugs: readonly string[], since: string) {
    const rows = await this.prisma.ratingChange.findMany({
      where: {
        fighter: { slug: { in: [...slugs] } },
        fight: { event: { date: { gte: new Date(since) } } },
      },
      orderBy: [{ fighterId: 'asc' }, { number: 'asc' }],
      select: { before: true, after: true, fighter: { select: { slug: true } } },
    });
    return rows.map(({ fighter, before, after }) => ({ slug: fighter.slug, before, after }));
  }

  async listPeaksOf(slugs: readonly string[]) {
    const rows = await this.prisma.ratingChange.findMany({
      where: { fighter: { slug: { in: [...slugs] } } },
      orderBy: [{ after: 'desc' }, { number: 'asc' }],
      distinct: ['fighterId'],
      select: peakSelect,
    });
    return rows.map(toPeak);
  }
  async listYearLeaders() {
    const best = await this.prisma.$queryRaw<{ fighterId: string; fightId: string }[]>`
      SELECT DISTINCT ON (y."year") y."fighterId", y."fightId" FROM (
        SELECT DISTINCT ON (r."fighterId", EXTRACT(YEAR FROM e."date"))
          r."fighterId", r."fightId", r."after", EXTRACT(YEAR FROM e."date") AS "year"
        FROM "RatingChange" r JOIN "Fight" f ON f."id" = r."fightId" JOIN "FightEvent" e ON e."id" = f."eventId"
        ORDER BY r."fighterId", EXTRACT(YEAR FROM e."date"), r."number" DESC
      ) y
      ORDER BY y."year" DESC, y."after" DESC, y."fighterId"`;
    const rows = await this.prisma.ratingChange.findMany({
      where: { OR: best },
      select: peakSelect,
    });
    return rows.map(toPeak).sort((x, y) => y.date.localeCompare(x.date));
  }

  async listYearStandings() {
    const { _max } = await this.prisma.fightEvent.aggregate({ _max: { date: true } });
    const years = await this.prisma.$queryRaw<{ year: number }[]>`
      SELECT DISTINCT EXTRACT(YEAR FROM "date")::int AS "year" FROM "FightEvent"`;
    const last = _max.date && toDay(_max.date);
    const days = years.map(({ year }) => `${year}-12-31`);
    const rows = await this.standingsOn(
      last ? days.map((day) => (day < last ? day : last)) : [],
      2,
    );
    return rows.map(({ day, place, ...row }) => ({
      ...row,
      year: Number(day.slice(0, 4)),
      place: place === 1 ? (1 as const) : (2 as const),
    }));
  }

  async listStandingsOn(days: readonly string[], division: string, places: number | null) {
    const rows = await this.standingsOn(days, places, division);
    return rows.map(({ day, place, fighter, elo }) => ({ day, place, fighter, elo }));
  }

  /**
   * Our ranking on each day, by division, day and place. Someone is in the division of the last fight, with the Elo
   * right after the last rated night, for 18 months.
   */
  private async standingsOn(
    days: readonly string[],
    places: number | null,
    division: string | null = null,
  ) {
    const rows = await this.prisma.$queryRaw<
      { day: string; division: string; fighterId: string; elo: number; place: number }[]
    >`
      WITH cut AS (
        SELECT DISTINCT d::date AS "day" FROM unnest(${[...days]}::text[]) d
      ), sides AS (
        SELECT e."date", f."weightClass", x."fighterId"
        FROM "Fight" f JOIN "FightEvent" e ON e."id" = f."eventId"
        CROSS JOIN LATERAL (VALUES (f."fighterAId"), (f."fighterBId")) x("fighterId")
      ), title_win AS (
        SELECT e."date", f."weightClass",
          CASE f."winner" WHEN 'a' THEN f."fighterAId" ELSE f."fighterBId" END AS "fighterId"
        FROM "Fight" f JOIN "FightEvent" e ON e."id" = f."eventId"
        WHERE f."isTitle" AND f."winner" IN ('a', 'b')
      ), last_title AS (
        -- Who won the most recent title fight of each division by that day.
        SELECT DISTINCT ON (c."day", t."weightClass") c."day", t."weightClass", t."fighterId", t."date"
        FROM cut c JOIN title_win t ON t."date" <= c."day"
        ORDER BY c."day", t."weightClass", t."date" DESC
      ), home AS (
        -- That fighter stays in that division whatever the class of the last fight (the latest win, when it is two).
        SELECT DISTINCT ON (t."day", t."fighterId") t."day", t."fighterId", t."weightClass"
        FROM last_title t
        ORDER BY t."day", t."fighterId", t."date" DESC
      ), last_fight AS (
        SELECT DISTINCT ON (c."day", s."fighterId") c."day", s."fighterId", s."weightClass", s."date"
        FROM cut c JOIN sides s ON s."date" <= c."day"
        ORDER BY c."day", s."fighterId", s."date" DESC
      ), last_elo AS (
        SELECT DISTINCT ON (c."day", r."fighterId") c."day", r."fighterId", r."after"
        FROM cut c
        JOIN "FightEvent" e ON e."date" <= c."day"
        JOIN "Fight" f ON f."eventId" = e."id"
        JOIN "RatingChange" r ON r."fightId" = f."id"
        ORDER BY c."day", r."fighterId", e."date" DESC, r."number" DESC
      ), placed AS (
        SELECT l."day", COALESCE(h."weightClass", l."weightClass") AS "division", l."fighterId", o."after" AS "elo",
          (row_number() OVER (
            PARTITION BY l."day", COALESCE(h."weightClass", l."weightClass") ORDER BY o."after" DESC, l."fighterId"
          ))::int AS "place"
        FROM last_fight l JOIN last_elo o ON o."day" = l."day" AND o."fighterId" = l."fighterId"
        LEFT JOIN home h ON h."day" = l."day" AND h."fighterId" = l."fighterId"
        WHERE l."date" >= l."day" - INTERVAL '18 months'
      )
      SELECT "day"::text AS "day", "division", "fighterId", "elo", "place" FROM placed
      WHERE (${places}::int IS NULL OR "place" <= ${places}::int)
        AND (${division}::text IS NULL OR "division" = ${division}::text)
      ORDER BY "division", "day", "place"`;
    const fighters = await this.fightersById(rows.map((r) => r.fighterId));
    return rows.flatMap(({ fighterId, ...row }) => {
      const fighter = fighters.get(fighterId);
      return fighter ? [{ ...row, fighter }] : [];
    });
  }

  async listWhereabouts(slugs: readonly string[]): Promise<Whereabouts[]> {
    const rows = await this.prisma.$queryRaw<
      (Omit<Whereabouts, 'lastFight'> & { last: Date | null })[]
    >`
      SELECT x."slug", r."division", r."divisionRank" AS "rank", COALESCE(r."retired", false) AS "retired",
        (SELECT max(e."date") FROM "Fight" f JOIN "FightEvent" e ON e."id" = f."eventId"
         WHERE x."id" IN (f."fighterAId", f."fighterBId")) AS "last"
      FROM "Fighter" x LEFT JOIN "FighterRating" r ON r."fighterId" = x."id"
      WHERE x."slug" = ANY(${[...slugs]}::text[])`;
    return rows.map(({ last, ...row }) => ({ ...row, lastFight: last && toDay(last) }));
  }

  async listFighterCards() {
    const rows = await this.prisma.$queryRaw<
      (Omit<FighterCard, 'fighter'> & { fighterId: string; promotion: string })[]
    >`
      WITH main AS (
        SELECT p."id", p."shortName" FROM "Promotion" p
        JOIN "FightEvent" e ON e."promotionId" = p."id" JOIN "Fight" f ON f."eventId" = e."id"
        GROUP BY p."id" ORDER BY count(*) DESC, p."slug" LIMIT 1
      ), sides AS (
        SELECT x."fighterId", x."corner", f."id" AS "fightId", f."winner", f."weightClass", e."date", m."shortName"
        FROM main m JOIN "FightEvent" e ON e."promotionId" = m."id" JOIN "Fight" f ON f."eventId" = e."id"
        CROSS JOIN LATERAL (VALUES (f."fighterAId", 'a'), (f."fighterBId", 'b')) x("fighterId", "corner")
      )
      SELECT s."fighterId", min(s."shortName") AS "promotion",
        (array_agg(s."weightClass" ORDER BY s."date" DESC, s."fightId"))[1] AS "division",
        min(x."stance") AS "stance",
        EXTRACT(YEAR FROM min(x."birthDate"))::int AS "born",
        EXTRACT(YEAR FROM min(s."date"))::int AS "debut",
        max(r."after")::int AS "best",
        (count(*) FILTER (WHERE s."winner"::text = s."corner"))::int AS "wins",
        count(*)::int AS "fights"
      FROM sides s JOIN "Fighter" x ON x."id" = s."fighterId"
      LEFT JOIN "RatingChange" r ON r."fightId" = s."fightId" AND r."fighterId" = s."fighterId"
      GROUP BY s."fighterId"`;
    const fighters = await this.fightersById(rows.map((r) => r.fighterId));
    return {
      promotion: rows[0]?.promotion ?? '',
      cards: rows.flatMap(({ fighterId, promotion: _, ...card }) => {
        const fighter = fighters.get(fighterId);
        return fighter ? [{ ...card, fighter }] : [];
      }),
    };
  }

  async listStyles(): Promise<StyleTotals[]> {
    const rows = await this.prisma.$queryRaw<
      (Omit<StyleTotals, 'fighter'> & { fighterId: string })[]
    >`
      WITH sides AS (
        SELECT x."fighterId", f."id" AS "fightId", f."weightClass", e."date",
          r."positions" AS p, r."positions"->x.me AS own, r."positions"->x.you AS other, r."stats"->x.me AS stats
        FROM "FightRound" r JOIN "Fight" f ON f."id" = r."fightId" JOIN "FightEvent" e ON e."id" = f."eventId"
        CROSS JOIN LATERAL (VALUES (f."fighterAId", 'a', 'b'), (f."fighterBId", 'b', 'a')) x("fighterId", me, you)
        WHERE r."positions" IS NOT NULL
      ), added AS (
        SELECT "fighterId", count(DISTINCT "fightId")::int AS "fights",
          bool_or("weightClass" LIKE 'Women''s %') AS "women",
          (array_agg("weightClass" ORDER BY "date" DESC, "fightId"))[1] AS "division",
          sum((p->>'distance')::int)::int AS "distance",
          sum((p->>'clinch')::int)::int AS "clinch",
          sum((p->>'ground')::int)::int AS "ground",
          jsonb_build_object(
            'clinch', sum((own->'control'->>'clinch')::int),
            'halfGuard', sum((own->'control'->>'halfGuard')::int),
            'guard', sum((own->'control'->>'guard')::int),
            'side', sum((own->'control'->>'side')::int),
            'back', sum((own->'control'->>'back')::int),
            'mount', sum((own->'control'->>'mount')::int),
            'ground', sum((own->'control'->>'ground')::int)
          ) AS "control",
          sum((SELECT sum(value::int) FROM jsonb_each_text(other->'control')))::int AS "controlled",
          jsonb_build_object(
            'head', sum((own->'strikes'->>'head')::int),
            'body', sum((own->'strikes'->>'body')::int),
            'leg', sum((own->'strikes'->>'leg')::int)
          ) AS "strikes",
          jsonb_build_object(
            'head', sum((stats->>'headLanded')::int),
            'body', sum((stats->>'bodyLanded')::int),
            'leg', sum((stats->>'legLanded')::int)
          ) AS "significant",
          sum((SELECT sum(value::int) FROM jsonb_each_text(other->'strikes')))::int AS "taken",
          sum((stats->>'knockdowns')::int)::int AS "knockdowns",
          sum((stats->>'takedownsAttempted')::int)::int AS "takedownsTried",
          sum((stats->>'submissionAttempts')::int)::int AS "submissionsTried"
        FROM sides GROUP BY "fighterId"
      )
      SELECT added.*, x."team",
        (SELECT max(c."after")::int FROM "RatingChange" c WHERE c."fighterId" = added."fighterId") AS "best"
      FROM added JOIN "Fighter" x ON x."id" = added."fighterId"`;
    const fighters = await this.fightersById(rows.map((r) => r.fighterId));
    return rows.flatMap(({ fighterId, ...totals }) => {
      const fighter = fighters.get(fighterId);
      return fighter ? [{ ...totals, fighter }] : [];
    });
  }

  private async fightersById(ids: readonly string[]) {
    const fighters = await this.prisma.fighter.findMany({
      where: { id: { in: [...new Set(ids)] } },
      select: { ...fighterSelect, id: true },
    });
    return new Map(fighters.map(({ id, ...fighter }) => [id, toFighter(fighter)]));
  }

  async listWins(): Promise<Win[]> {
    const rows = await this.prisma.fight.findMany({
      where: { winner: { not: null } },
      select: {
        id: true,
        winner: true,
        event: { select: { date: true } },
        fighterA: { select: { slug: true } },
        fighterB: { select: { slug: true } },
      },
    });
    return rows.map(({ id, winner, event, fighterA: a, fighterB: b }) => ({
      fightId: id,
      date: toDay(event.date),
      winner: winner === 'a' ? a.slug : b.slug,
      loser: winner === 'a' ? b.slug : a.slug,
    }));
  }

  async listFightsById(ids: readonly string[]) {
    const rows = await this.prisma.fight.findMany({
      where: { id: { in: [...ids] } },
      select: summarySelect,
    });
    const byId = new Map(rows.map((row) => [row.id, toSummary(row)]));
    return ids.flatMap((id) => byId.get(id) ?? []);
  }

  async listJudgedDecisions(): Promise<JudgedDecision[]> {
    const rows = await this.prisma.fight.findMany({
      where: { method: { in: [...DECISIONS] }, scores: { some: {} } },
      select: {
        id: true,
        weightClass: true,
        isTitle: true,
        deductions: true,
        event: { select: { date: true } },
        rounds: { orderBy: { number: 'asc' }, select: { number: true, aiConfidence: true } },
        scores: {
          orderBy: { judge: { slug: 'asc' } },
          select: { round: true, scoreA: true, scoreB: true },
        },
      },
    });
    return rows.map(({ id, weightClass, isTitle, deductions, event, rounds, scores }) => {
      const taken = deductionsSchema.parse(deductions);
      return {
        fightId: id,
        date: toDay(event.date),
        division: weightClass,
        isTitle,
        rounds: rounds.map(({ number, aiConfidence }) => ({
          picks: scores
            .filter((s) => s.round === number)
            .map((s) => roundWinner({ a: s.scoreA, b: s.scoreB }, number, taken)),
          confidence: aiConfidence,
        })),
      };
    });
  }

  async listTitleWins() {
    const rows = await this.prisma.fight.findMany({
      where: { isTitle: true, winner: { not: null } },
      select: {
        weightClass: true,
        winner: true,
        event: { select: { date: true } },
        fighterA: { select: fighterSelect },
        fighterB: { select: fighterSelect },
      },
    });
    return rows.map(({ weightClass, winner, event, fighterA, fighterB }) => ({
      date: toDay(event.date),
      division: weightClass,
      fighter: toFighter(winner === 'a' ? fighterA : fighterB),
    }));
  }
  async listUpsets(limit: number, nights: number) {
    const best = await this.prisma.$queryRaw<{ id: string }[]>`
      SELECT f."id" FROM "Fight" f
      JOIN "RatingChange" a ON a."fightId" = f."id" AND a."fighterId" = f."fighterAId" AND a."number" > ${nights}
      JOIN "RatingChange" b ON b."fightId" = f."id" AND b."fighterId" = f."fighterBId" AND b."number" > ${nights}
      WHERE f."winner" IS NOT NULL AND (CASE f."winner" WHEN 'a' THEN b."before" - a."before" ELSE a."before" - b."before" END) > 0
      ORDER BY (CASE f."winner" WHEN 'a' THEN b."before" - a."before" ELSE a."before" - b."before" END) DESC, f."id"
      LIMIT ${limit}`;
    const rows = await this.prisma.fight.findMany({
      where: { id: { in: best.map((r) => r.id) } },
      select: summarySelect,
    });
    const order = new Map(best.map(({ id }, i) => [id, i]));
    return rows.sort((x, y) => (order.get(x.id) ?? 0) - (order.get(y.id) ?? 0)).map(toSummary);
  }

  async listOutcomes(): Promise<Outcome[]> {
    const rows = await this.prisma.fight.findMany({
      select: {
        weightClass: true,
        method: true,
        winner: true,
        fighterAId: true,
        fighterBId: true,
        event: { select: { date: true } },
        ratingChanges: { select: { fighterId: true, before: true, number: true } },
      },
    });
    return rows.map(({ event, fighterAId, fighterBId, ratingChanges, ...fight }) => {
      const side = (id: string) => {
        const change = ratingChanges.find((c) => c.fighterId === id);
        return change && { before: change.before, number: change.number };
      };
      const [a, b] = [side(fighterAId), side(fighterBId)];
      return { ...fight, date: toDay(event.date), elo: a && b ? { a, b } : null };
    });
  }

  async listJudgedRounds(): Promise<JudgedRound[]> {
    const fights = await this.prisma.fight.findMany({
      where: { scores: { some: {} } },
      select: {
        id: true,
        deductions: true,
        event: { select: { date: true } },
        rounds: { select: { number: true, aiWinner: true } },
        scores: {
          orderBy: { judge: { slug: 'asc' } },
          select: {
            round: true,
            scoreA: true,
            scoreB: true,
            judge: { select: { slug: true, name: true } },
          },
        },
      },
    });
    return fights.flatMap(({ id, deductions, event, rounds, scores }) => {
      const taken = deductionsSchema.parse(deductions);
      const ai = new Map(rounds.map((r) => [r.number, r.aiWinner]));
      const date = toDay(event.date);
      return [...new Set(scores.map((s) => s.round))].map((round) => ({
        fightId: id,
        round,
        date,
        picks: scores
          .filter((s) => s.round === round)
          .map(({ judge, scoreA, scoreB }) => ({
            judge,
            winner: roundWinner({ a: scoreA, b: scoreB }, round, taken),
          })),
        ai: ai.get(round) ?? null,
      }));
    });
  }

  async listSplitCardsOf(judgeSlug: string): Promise<SplitCard[]> {
    const mine = { judge: { slug: judgeSlug } };
    const rows = await this.prisma.fight.findMany({
      where: { method: { in: ['decision_split', 'decision_majority'] }, scores: { some: mine } },
      orderBy: [{ event: { date: 'desc' } }, { position: 'asc' }],
      select: { ...summarySelect, scores: { where: mine, select: { scoreA: true, scoreB: true } } },
    });
    return rows.map((row) => ({
      fight: toSummary(row),
      card: {
        a: row.scores.reduce((sum, s) => sum + s.scoreA, 0),
        b: row.scores.reduce((sum, s) => sum + s.scoreB, 0),
      },
    }));
  }

  async listRoster() {
    const [fighters, peaks] = await Promise.all([
      this.prisma.fighter.findMany({
        orderBy: { slug: 'asc' },
        select: { ...fighterSelect, id: true, team: true, rating: { select: { division: true } } },
      }),
      this.prisma.$queryRaw<
        { fighterId: string; elo: number; date: Date; eventName: string; weightClass: string }[]
      >`
        SELECT DISTINCT ON (r."fighterId") r."fighterId", r."after" AS "elo", e."date", e."name" AS "eventName", f."weightClass"
        FROM "RatingChange" r JOIN "Fight" f ON f."id" = r."fightId" JOIN "FightEvent" e ON e."id" = f."eventId"
        ORDER BY r."fighterId", r."after" DESC, r."number"`,
    ]);
    const best = new Map(peaks.map((p) => [p.fighterId, p]));
    return fighters.map(({ id, rating, team, ...fighter }) => {
      const peak = best.get(id);
      return {
        ...toFighter(fighter),
        team,
        women: isWomens(rating?.division ?? peak?.weightClass ?? ''),
        peak: peak ? { elo: peak.elo, date: toDay(peak.date), eventName: peak.eventName } : null,
      };
    });
  }

  async listGyms() {
    const rows = await this.prisma.fighter.findMany({
      where: { NOT: { gyms: { equals: [] } } },
      select: { slug: true, gyms: true },
    });
    return rows.map(({ slug, gyms }) => ({ slug, gyms: gymsSchema.parse(gyms) }));
  }

  async listFightsOf(slugs: readonly string[]) {
    const known = { slug: { in: [...slugs] } };
    const rows = await this.prisma.fight.findMany({
      where: { OR: [{ fighterA: known }, { fighterB: known }] },
      orderBy: newestFirst,
      select: summarySelect,
    });
    return rows.map(toSummary);
  }

  async listFighterIndex() {
    const rows = await this.prisma.fighter.findMany({
      orderBy: { slug: 'asc' },
      select: { ...fighterSelect, updatedAt: true },
    });
    return rows.map(({ updatedAt, ...fighter }) => ({ ...toFighter(fighter), updatedAt }));
  }

  async listFightIndex() {
    const rows = await this.prisma.fight.findMany({
      orderBy: newestFirst,
      select: { slug: true, updatedAt: true, event: { select: { slug: true } } },
    });
    return rows.map(({ slug, updatedAt, event }) => ({ eventSlug: event.slug, slug, updatedAt }));
  }
}

function filterWhere(filter: FightQuery['filter']): Prisma.FightWhereInput {
  switch (filter) {
    case 'all':
      return {};
    case 'decisions':
      return { method: { in: [...DECISIONS, 'draw'] } };
    case 'finishes':
      return { method: { in: ['ko_tko', 'submission'] } };
    case 'disagreed':
      return { aiDisagrees: true };
  }
}

/** Fighter slugs have no accents, so "prochazka" also finds "Procházka". */
function fighterWhere(name: string): Prisma.FighterWhereInput {
  const slug = name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’.]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return {
    OR: [
      { name: { contains: name, mode: 'insensitive' } },
      ...(slug ? [{ slug: { contains: slug } }] : []),
    ],
  };
}

function nameWhere(name: string): Prisma.FightWhereInput {
  const matches = fighterWhere(name);
  return { OR: [{ fighterA: matches }, { fighterB: matches }] };
}

const toDay = (date: Date) => date.toISOString().slice(0, 10);

function toEvent(row: EventRow): EventRef {
  return {
    slug: row.slug,
    name: row.name,
    date: toDay(row.date),
    venue: row.venue,
    city: row.city,
    promotion: row.promotion,
  };
}

function toFighter(row: FighterRow): FighterRef {
  const {
    photoUrl: url,
    photoAuthor: author,
    photoLicense: license,
    photoLicenseUrl: licenseUrl,
    photoSourceUrl: sourceUrl,
  } = row;
  const photo =
    url && author && license && sourceUrl ? { url, author, license, licenseUrl, sourceUrl } : null;
  return { name: row.name, shortName: row.shortName, slug: row.slug, country: row.country, photo };
}

function toFighterSummary(row: FighterSummaryRow): FighterSummary {
  const {
    recordWins: wins,
    recordLosses: losses,
    recordDraws: draws,
    recordNoContests: noContests,
    recordDate: date,
  } = row;
  const known =
    wins !== null && losses !== null && draws !== null && noContests !== null && date !== null;
  return {
    ...toFighter(row),
    nickname: row.nickname,
    record: known ? { wins, losses, draws, noContests, date: toDay(date) } : null,
  };
}

function toProfile(row: ProfileRow): FighterProfile {
  const analysed = (corner: 'a' | 'b') => (row: ProfileRow['fightsAsA'][number]) => {
    const fight = toSummary(row);
    return {
      fight,
      corner,
      rounds: row.rounds.map((r) => ({ seconds: r.seconds, stats: statsSchema.parse(r.stats) })),
      elo: fight.elo?.sides[corner] ?? null,
    };
  };
  return {
    ...toFighterSummary(row),
    birthDate: row.birthDate && toDay(row.birthDate),
    heightInches: row.heightInches,
    reachInches: row.reachInches,
    stance: row.stance,
    team: row.team,
    gyms: stints(gymsSchema.parse(row.gyms)),
    rating: row.rating && { ...row.rating, asOf: toDay(row.rating.asOf) },
    official: row.officialRanks.map(toOfficial),
    // Tournaments had several fights a night: the last one is the highest on the card.
    fights: [...row.fightsAsA.map(analysed('a')), ...row.fightsAsB.map(analysed('b'))].sort(
      (x, y) =>
        y.fight.event.date.localeCompare(x.fight.event.date) || x.fight.position - y.fight.position,
    ),
    bouts: row.careerBouts.map((bout) => ({
      date: toDay(bout.date),
      opponent: bout.opponent
        ? { ...toFighter(bout.opponent), name: bout.opponentName }
        : {
            name: bout.opponentName,
            shortName: lastName(bout.opponentName),
            slug: null,
            country: null,
            photo: null,
          },
      eventName: bout.eventName,
      result: bout.result,
      method: bout.method,
      endRound: bout.endRound,
      endSecond: bout.endSecond,
    })),
  };
}

function toSummary(row: SummaryRow): FightSummary {
  return {
    id: row.id,
    slug: row.slug,
    event: toEvent(row.event),
    position: row.position,
    weightClass: row.weightClass,
    isTitle: row.isTitle,
    fighters: { a: toFighter(row.fighterA), b: toFighter(row.fighterB) },
    method: row.method,
    methodDetail: row.methodDetail,
    winner: row.winner,
    endRound: row.endRound,
    endSecond: row.endSecond,
    ai:
      row.aiTotalA !== null && row.aiTotalB !== null ? { a: row.aiTotalA, b: row.aiTotalB } : null,
    aiDisagrees: row.aiDisagrees,
    elo: toElo(row),
  };
}

const toOfficial = (row: { division: string; rank: number; asOf: Date }) => ({
  ...row,
  asOf: toDay(row.asOf),
});

function toElo({ ratingChanges, fighterAId, fighterBId }: SummaryRow): FightElo | null {
  const rows = {
    a: ratingChanges.find((c) => c.fighterId === fighterAId),
    b: ratingChanges.find((c) => c.fighterId === fighterBId),
  };
  const side = (row: typeof rows.a) =>
    row ? { before: row.before, after: row.after, number: row.number } : null;
  const first = rows.a ?? rows.b;
  if (!first) return null;
  const { weight, winnerAhead, passed } = first;
  return {
    sides: { a: side(rows.a), b: side(rows.b) },
    why: rows.a && rows.b && weight !== null ? { weight, winnerAhead, passed } : null,
  };
}

function toFight(row: FightRow): Fight {
  return {
    ...toSummary(row),
    teams: { a: teamsThen(row, row.fighterA), b: teamsThen(row, row.fighterB) },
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

const teamsThen = (row: FightRow, fighter: FightRow['fighterA']) =>
  teamsOn(stints(gymsSchema.parse(fighter.gyms)), toDay(row.event.date));

function toRound(row: FightRow['rounds'][number]): Round {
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
function toScorecards(scores: FightRow['scores']): Scorecard[] {
  const byJudge = new Map<string, { judge: string; slug: string; rounds: ScorePair[] }>();
  for (const { judge, scoreA, scoreB } of scores) {
    const card = byJudge.get(judge.slug) ?? { judge: judge.name, slug: judge.slug, rounds: [] };
    card.rounds.push({ a: scoreA, b: scoreB });
    byJudge.set(judge.slug, card);
  }
  return [...byJudge.values()].sort((x, y) => x.judge.localeCompare(y.judge));
}
