import { Prisma, type PrismaClient } from "@/generated/prisma/client";
import type { EventImport } from "../domain/event-import";

/**
 * Creates or updates one event with its fights, all or nothing. Rows are matched by the source's ids;
 * hand-written `headline` and `dek` are never touched. Rounds and scores are replaced, so a corrected
 * export leaves no old rows behind.
 */
export async function importEvent(prisma: PrismaClient, { event, fighters, judges }: EventImport): Promise<{ fights: number }> {
  const { fights, date, ...rest } = event;
  await prisma.$transaction(
    async (tx) => {
      const eventData = { ...rest, date: new Date(`${date}T00:00:00Z`) };
      const { id: eventId } = await tx.fightEvent.upsert({
        where: { sourceId: event.sourceId },
        create: eventData,
        update: eventData,
        select: { id: true },
      });

      const fighterIds = new Map<number, string>();
      for (const { photo, ...fighter } of fighters) {
        const data = {
          ...fighter,
          ...(photo === undefined
            ? {}
            : {
                photoUrl: photo?.url ?? null,
                photoAuthor: photo?.author ?? null,
                photoLicense: photo?.license ?? null,
                photoLicenseUrl: photo?.licenseUrl ?? null,
                photoSourceUrl: photo?.sourceUrl ?? null,
              }),
        };
        const row = await tx.fighter.upsert({ where: { sourceId: fighter.sourceId }, create: data, update: data, select: { id: true } });
        fighterIds.set(fighter.sourceId, row.id);
      }
      const judgeIds = new Map<number, string>();
      for (const judge of judges) {
        const row = await tx.judge.upsert({ where: { sourceId: judge.sourceId }, create: judge, update: judge, select: { id: true } });
        judgeIds.set(judge.sourceId, row.id);
      }

      const rounds: Prisma.FightRoundCreateManyInput[] = [];
      const scores: Prisma.JudgeScoreCreateManyInput[] = [];
      for (const { a, b, rounds: fightRounds, scores: fightScores, ...fight } of fights) {
        const data = { ...fight, eventId, fighterAId: must(fighterIds, a), fighterBId: must(fighterIds, b) };
        const { id: fightId } = await tx.fight.upsert({ where: { sourceId: fight.sourceId }, create: data, update: data, select: { id: true } });
        for (const { ai, takedowns, ...round } of fightRounds) {
          rounds.push({
            ...round,
            fightId,
            takedowns: takedowns ?? Prisma.DbNull,
            aiWinner: ai?.winner ?? null,
            aiScoreA: ai?.a ?? null,
            aiScoreB: ai?.b ?? null,
            aiConfidence: ai?.confidence ?? null,
            aiFactors: ai?.factors ?? [],
          });
        }
        for (const s of fightScores) {
          scores.push({ fightId, judgeId: must(judgeIds, s.judge), round: s.round, scoreA: s.a, scoreB: s.b });
        }
      }
      const fightId = { in: [...new Set(rounds.map((r) => r.fightId))] };
      await tx.fightRound.deleteMany({ where: { fightId } });
      await tx.judgeScore.deleteMany({ where: { fightId } });
      await tx.fightRound.createMany({ data: rounds });
      await tx.judgeScore.createMany({ data: scores });
    },
    { maxWait: 10_000, timeout: 30_000 },
  );
  return { fights: fights.length };
}

function must(ids: ReadonlyMap<number, string>, key: number): string {
  const id = ids.get(key);
  if (!id) throw new Error(`Unknown source id ${key}`);
  return id;
}
