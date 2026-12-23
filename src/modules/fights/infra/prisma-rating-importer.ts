import type { PrismaClient } from '@/generated/prisma/client';
import type { RatingsImport } from '../domain/rating-import';

/**
 * Replaces every rating at once: a new fight moves the whole table, so a partial update would mix two calculations.
 * Fighters or fights that aren't on the site are skipped and reported.
 */
export async function importRatings(
  prisma: PrismaClient,
  { asOf, fighters, official }: RatingsImport,
): Promise<{ fighters: number; changes: number; unknown: number[] }> {
  const [fighterRows, fightRows] = await Promise.all([
    prisma.fighter.findMany({ select: { id: true, sourceId: true } }),
    prisma.fight.findMany({
      select: { id: true, sourceId: true, fighterAId: true, fighterBId: true },
    }),
  ]);
  const ids = new Map(fighterRows.map((r) => [r.sourceId, r.id]));
  const fights = new Map(fightRows.map((r) => [r.sourceId, r]));
  const unknown: number[] = [];
  const known = fighters.flatMap(({ sourceId, ...f }) => {
    const fighterId = ids.get(sourceId);
    if (!fighterId) unknown.push(sourceId);
    return fighterId ? [{ ...f, fighterId }] : [];
  });
  const ratings = known.map(
    ({ fighterId, rating, active, retired, division, divisionRank, poundForPoundRank }) => ({
      fighterId,
      elo: rating,
      asOf,
      active,
      retired,
      division,
      divisionRank,
      poundForPoundRank,
    }),
  );
  const changes = known.flatMap(({ fighterId, history }) =>
    history.flatMap(({ fight, before, after, why }, i) => {
      const row = fights.get(fight);
      return row && (row.fighterAId === fighterId || row.fighterBId === fighterId)
        ? [
            {
              fighterId,
              fightId: row.id,
              before,
              after,
              number: i + 1,
              weight: why?.weight ?? null,
              winnerAhead: why?.ahead ?? null,
              passed: why?.passed ?? false,
            },
          ]
        : [];
    }),
  );
  const ranks = official.ranks.flatMap(({ sourceId, division, rank }) => {
    const fighterId = ids.get(sourceId);
    return fighterId ? [{ fighterId, division, rank, asOf: official.asOf }] : [];
  });
  await prisma.$transaction(
    async (tx) => {
      await tx.ratingChange.deleteMany();
      await tx.fighterRating.deleteMany();
      await tx.officialRank.deleteMany();
      // One JSON parameter per table: createMany sends every value on its own and took most of the 60 seconds a request may last.
      await tx.$executeRaw`
        INSERT INTO "FighterRating" ("fighterId", "elo", "asOf", "active", "retired", "division", "divisionRank", "poundForPoundRank")
        SELECT * FROM jsonb_to_recordset(${JSON.stringify(ratings)}::jsonb)
          AS r("fighterId" uuid, "elo" int, "asOf" date, "active" boolean, "retired" boolean, "division" text, "divisionRank" int, "poundForPoundRank" int)`;
      await tx.$executeRaw`
        INSERT INTO "OfficialRank" ("fighterId", "division", "rank", "asOf")
        SELECT * FROM jsonb_to_recordset(${JSON.stringify(ranks)}::jsonb) AS r("fighterId" uuid, "division" text, "rank" int, "asOf" date)`;
      await tx.$executeRaw`
        INSERT INTO "RatingChange" ("fighterId", "fightId", "before", "after", "number", "weight", "winnerAhead", "passed")
        SELECT * FROM jsonb_to_recordset(${JSON.stringify(changes)}::jsonb)
          AS r("fighterId" uuid, "fightId" uuid, "before" int, "after" int, "number" int, "weight" int, "winnerAhead" boolean, "passed" boolean)`;
    },
    { maxWait: 10_000, timeout: 50_000 },
  );
  return { fighters: known.length, changes: changes.length, unknown };
}
