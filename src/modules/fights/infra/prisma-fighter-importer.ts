import type { Prisma, PrismaClient } from '@/generated/prisma/client';
import type { FightersImport } from '../domain/fighter-import';
import { photoColumns } from './photo-columns';

const day = (date: string) => new Date(`${date}T00:00:00Z`);

/** Updates the profiles of fighters that already have a fight here and replaces their other bouts, all or nothing. */
export async function importFighters(
  prisma: PrismaClient,
  { fighters }: FightersImport,
): Promise<{ fighters: number; unknown: number[] }> {
  const sourceIds = new Set(
    fighters.flatMap((f) => [
      f.sourceId,
      ...f.bouts.flatMap((b) => (b.opponent === null ? [] : [b.opponent])),
    ]),
  );
  const rows = await prisma.fighter.findMany({
    where: { sourceId: { in: [...sourceIds] } },
    select: { id: true, sourceId: true },
  });
  const ids = new Map(rows.map((r) => [r.sourceId, r.id]));
  const known = fighters.flatMap((f) => {
    const id = ids.get(f.sourceId);
    return id ? [{ ...f, id }] : [];
  });

  const bouts: Prisma.CareerBoutCreateManyInput[] = known.flatMap((f) =>
    f.bouts.map(({ opponent, date, ...bout }) => ({
      ...bout,
      fighterId: f.id,
      date: day(date),
      opponentId: opponent === null ? null : (ids.get(opponent) ?? null),
    })),
  );
  await prisma.$transaction(
    async (tx) => {
      // Same order in every request, so two imports at the same time never wait for each other.
      for (const f of known.sort((x, y) => x.sourceId - y.sourceId)) {
        await tx.fighter.update({
          where: { id: f.id },
          data: {
            nickname: f.nickname,
            country: f.country,
            birthDate: f.birthDate && day(f.birthDate),
            heightInches: f.heightInches,
            reachInches: f.reachInches,
            stance: f.stance,
            team: f.team,
            gyms: f.gyms,
            ...photoColumns(f.photo),
            recordWins: f.record?.wins ?? null,
            recordLosses: f.record?.losses ?? null,
            recordDraws: f.record?.draws ?? null,
            recordNoContests: f.record?.noContests ?? null,
            recordDate: f.record && day(f.record.date),
          },
          select: { id: true },
        });
      }
      await tx.careerBout.deleteMany({ where: { fighterId: { in: known.map((f) => f.id) } } });
      await tx.careerBout.createMany({ data: bouts });
    },
    { maxWait: 10_000, timeout: 30_000 },
  );
  return {
    fighters: known.length,
    unknown: fighters.filter((f) => !ids.has(f.sourceId)).map((f) => f.sourceId),
  };
}
