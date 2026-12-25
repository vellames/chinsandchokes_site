import type { PrismaClient } from '@/generated/prisma/client';
import type { LeagueImporter } from '../application/ports/league.importer';
import type { LeaguesImport } from '../domain/league-import';

const day = (value: string) => new Date(`${value}T00:00:00Z`);

/** Adapter: LeagueImporter on Postgres. One calculation makes every number, so it replaces them all together. */
export class PrismaLeagueImporter implements LeagueImporter {
  constructor(private readonly prisma: PrismaClient) {}

  async replaceAll({ asOf, leagues }: LeaguesImport) {
    const sourceIds = leagues.flatMap((l) => l.ranks.flatMap((r) => r.sourceId ?? []));
    const known = await this.prisma.fighter.findMany({
      where: { sourceId: { in: sourceIds } },
      select: { id: true, sourceId: true },
    });
    const ids = new Map(known.map((f) => [f.sourceId, f.id]));
    const rows = leagues.map((league) =>
      league.ranks.map(({ sourceId, lastFight, ...rank }) => ({
        ...rank,
        lastFight: day(lastFight),
        fighterId: (sourceId !== null && ids.get(sourceId)) || null,
      })),
    );
    await this.prisma.$transaction([
      this.prisma.league.deleteMany(),
      ...leagues.map(({ slug, name, shortName, test }, i) =>
        this.prisma.league.create({
          data: {
            slug,
            name,
            shortName,
            position: i + 1,
            asOf: day(asOf),
            testedFights: test.fights,
            testedSince: test.since,
            favoriteWon: test.favoriteWon,
            ranks: { createMany: { data: rows[i] ?? [] } },
          },
        }),
      ),
    ]);
    const all = rows.flat();
    return {
      leagues: leagues.length,
      fighters: all.length,
      linked: all.filter((r) => r.fighterId !== null).length,
    };
  }
}
