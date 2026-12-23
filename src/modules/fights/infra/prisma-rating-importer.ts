import type { PrismaClient } from "@/generated/prisma/client";
import type { RatingsImport } from "../domain/rating-import";

const CHUNK = 5000;

/**
 * Replaces every rating at once: a new fight moves the whole table, so a partial update would mix two calculations.
 * Fighters or fights that aren't on the site are skipped and reported.
 */
export async function importRatings(prisma: PrismaClient, { asOf, fighters, official }: RatingsImport): Promise<{ fighters: number; changes: number; unknown: number[] }> {
  const [fighterRows, fightRows] = await Promise.all([
    prisma.fighter.findMany({ select: { id: true, sourceId: true } }),
    prisma.fight.findMany({ select: { id: true, sourceId: true, fighterAId: true, fighterBId: true } }),
  ]);
  const ids = new Map(fighterRows.map((r) => [r.sourceId, r.id]));
  const fights = new Map(fightRows.map((r) => [r.sourceId, r]));
  const unknown: number[] = [];
  const known = fighters.flatMap(({ sourceId, ...f }) => {
    const fighterId = ids.get(sourceId);
    if (!fighterId) unknown.push(sourceId);
    return fighterId ? [{ ...f, fighterId }] : [];
  });
  const day = new Date(`${asOf}T00:00:00Z`);
  const ratings = known.map(({ fighterId, rating, active, retired, division, divisionRank, poundForPoundRank }) => ({
    fighterId,
    elo: rating,
    asOf: day,
    active,
    retired,
    division,
    divisionRank,
    poundForPoundRank,
  }));
  const changes = known.flatMap(({ fighterId, history }) =>
    history.flatMap(({ fight, before, after, why }, i) => {
      const row = fights.get(fight);
      return row && (row.fighterAId === fighterId || row.fighterBId === fighterId)
        ? [{ fighterId, fightId: row.id, before, after, number: i + 1, weight: why?.weight ?? null, winnerAhead: why?.ahead ?? null, passed: why?.passed ?? false }]
        : [];
    }),
  );
  const officialDay = new Date(`${official.asOf}T00:00:00Z`);
  const ranks = official.ranks.flatMap(({ sourceId, division, rank }) => {
    const fighterId = ids.get(sourceId);
    return fighterId ? [{ fighterId, division, rank, asOf: officialDay }] : [];
  });
  await prisma.$transaction(
    async (tx) => {
      await tx.ratingChange.deleteMany();
      await tx.fighterRating.deleteMany();
      await tx.officialRank.deleteMany();
      await tx.fighterRating.createMany({ data: ratings });
      await tx.officialRank.createMany({ data: ranks });
      for (let i = 0; i < changes.length; i += CHUNK) await tx.ratingChange.createMany({ data: changes.slice(i, i + CHUNK) });
    },
    { maxWait: 10_000, timeout: 50_000 },
  );
  return { fighters: known.length, changes: changes.length, unknown };
}
