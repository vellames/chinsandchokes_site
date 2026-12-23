import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { PrismaClient } from '@/generated/prisma/client';
import { createTestPrisma, resetDatabase } from '@/testing/integration-database';
import { ImportFightEventUseCase } from '../application/import-fight-event.use-case';
import { ImportFighterProfilesUseCase } from '../application/import-fighter-profiles.use-case';
import { PROFILES, seedFights, UFC_1 } from '../testing/seed-fights';
import { PrismaFightImporter } from './prisma-fight-importer';

describe('PrismaFightImporter (integration)', () => {
  let prisma: PrismaClient;
  let seeded: Awaited<ReturnType<typeof seedFights>>;

  beforeAll(async () => {
    prisma = createTestPrisma();
    await resetDatabase(prisma);
    seeded = await seedFights(prisma);
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('stores events with their fights, rounds and scores', async () => {
    expect(seeded.first).toEqual({ fights: 2 });
    expect(seeded.second).toEqual({ fights: 1 });
    await expect(prisma.fightEvent.count()).resolves.toBe(2);
    await expect(prisma.fight.count()).resolves.toBe(3);
    // One round for the knockout, three for each decision.
    await expect(prisma.fightRound.count()).resolves.toBe(7);
    // Three judges and three rounds, for the two decisions.
    await expect(prisma.judgeScore.count()).resolves.toBe(18);
    await expect(prisma.promotion.count()).resolves.toBe(1);
  });

  it('stores an event date as that calendar day', async () => {
    const event = await prisma.fightEvent.findUniqueOrThrow({ where: { slug: 'ufc-1' } });

    expect(event.date.toISOString()).toBe('2026-05-09T00:00:00.000Z');
  });

  it('updates the same event when it is sent again, leaving no old rows behind', async () => {
    const sut = new ImportFightEventUseCase(new PrismaFightImporter(prisma));
    const renamed = { ...UFC_1, event: { ...UFC_1.event, name: 'UFC 1: Alves vs. Braga' } };

    await sut.execute(renamed);

    await expect(prisma.fightEvent.count()).resolves.toBe(2);
    await expect(prisma.fight.count()).resolves.toBe(3);
    await expect(prisma.fightRound.count()).resolves.toBe(7);
    await expect(prisma.judgeScore.count()).resolves.toBe(18);
    await expect(
      prisma.fightEvent.findUniqueOrThrow({ where: { slug: 'ufc-1' } }),
    ).resolves.toMatchObject({ name: 'UFC 1: Alves vs. Braga' });
    await sut.execute(UFC_1);
  });

  it('stores the profile and the bouts, and reports the fighters it does not know', async () => {
    expect(seeded.profiles).toEqual({ fighters: 1, unknown: [999] });
    const ana = await prisma.fighter.findUniqueOrThrow({
      where: { slug: 'ana-alves' },
      include: { careerBouts: { include: { opponent: true } } },
    });

    expect(ana).toMatchObject({ country: 'Brazil', team: 'Nova União', recordWins: 10 });
    expect(ana.birthDate?.toISOString()).toBe('1990-02-28T00:00:00.000Z');
    expect(ana.careerBouts).toHaveLength(1);
    expect(ana.careerBouts[0]?.opponent?.slug).toBe('cia-costa');
  });

  it('replaces the bouts of a fighter instead of adding to them', async () => {
    const sut = new ImportFighterProfilesUseCase(new PrismaFightImporter(prisma));

    await sut.execute(PROFILES);

    await expect(prisma.careerBout.count()).resolves.toBe(1);
  });

  it('stores ratings, the Elo history and the official ranks of the fighters it knows', async () => {
    // Six changes are ours; the one of the unknown fighter is left out.
    expect(seeded.ratings).toEqual({ fighters: 4, changes: 6, unknown: [999] });
    await expect(prisma.fighterRating.count()).resolves.toBe(4);
    await expect(prisma.ratingChange.count()).resolves.toBe(6);
    await expect(prisma.officialRank.count()).resolves.toBe(1);
    const ana = await prisma.fighterRating.findFirstOrThrow({
      where: { fighter: { slug: 'ana-alves' } },
    });

    expect(ana).toMatchObject({ elo: 1700, division: 'Lightweight', divisionRank: 1 });
    expect(ana.asOf.toISOString()).toBe('2026-06-14T00:00:00.000Z');
  });

  it('numbers the nights of each fighter in order', async () => {
    const changes = await prisma.ratingChange.findMany({
      where: { fighter: { slug: 'ana-alves' } },
      orderBy: { number: 'asc' },
      select: { number: true, before: true, after: true },
    });

    expect(changes).toEqual([
      { number: 1, before: 1500, after: 1600 },
      { number: 2, before: 1600, after: 1700 },
    ]);
  });
});
