import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import type { PrismaClient } from '@/generated/prisma/client';
import { seedFights } from '@/modules/fights/testing/seed-fights';
import { createTestPrisma, resetDatabase } from '@/testing/integration-database';
import { aLeagueImport, aRankImport } from '../testing/league-fixtures';
import { PrismaLeagueImporter } from './prisma-league-importer';
import { PrismaLeagueRepository } from './prisma-league-repository';

const ASOF = '2026-12-19';
const KSW = {
  ...aLeagueImport,
  slug: 'ksw',
  shortName: 'KSW',
  ranks: [{ ...aRankImport, sourceId: 555, name: 'Not Here', division: 'Heavyweight' }],
};

describe('leagues on Postgres (integration)', () => {
  let prisma: PrismaClient;

  beforeAll(async () => {
    prisma = createTestPrisma();
    await resetDatabase(prisma);
    await seedFights(prisma);
  });

  beforeEach(async () => {
    await prisma.league.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('stores the rankings and reads them back in the order sent', async () => {
    const stored = await new PrismaLeagueImporter(prisma).replaceAll({
      asOf: ASOF,
      leagues: [aLeagueImport, KSW],
    });
    const [pfl, ksw] = await new PrismaLeagueRepository(prisma).list();

    expect(stored).toEqual({ leagues: 2, fighters: 3, linked: 1 });
    expect(pfl).toMatchObject({
      slug: 'pfl',
      asOf: ASOF,
      test: { fights: 1104, favoriteWon: 733, since: 2021 },
    });
    const [first, second] = pfl?.divisions[0]?.fighters ?? [];
    // The one with a page here keeps the name of that page.
    expect(first).toMatchObject({ rank: 1, name: 'Ana Alves', page: { slug: 'ana-alves' } });
    expect(first).toMatchObject({ elo: 2090, margin: 406, wins: 11, lastFight: '2026-12-13' });
    expect(second).toMatchObject({ rank: 2, name: 'Bo Berg', country: null, page: null });
    expect(ksw?.divisions[0]?.fighters[0]).toMatchObject({ name: 'Not Here', page: null });
  });

  it('replaces everything: a promotion that is no longer sent is gone', async () => {
    const sut = new PrismaLeagueImporter(prisma);
    await sut.replaceAll({ asOf: ASOF, leagues: [aLeagueImport, KSW] });

    await sut.replaceAll({ asOf: ASOF, leagues: [KSW] });

    await expect(prisma.league.findMany({ select: { slug: true } })).resolves.toEqual([
      { slug: 'ksw' },
    ]);
    await expect(prisma.leagueRank.count()).resolves.toBe(1);
  });
});
