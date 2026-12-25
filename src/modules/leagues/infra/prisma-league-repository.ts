import type { PrismaClient } from '@/generated/prisma/client';
import { photoOf } from '@/modules/fights/domain/photo';
import type { LeagueRepository } from '../application/ports/league.repository';
import { toDivisions } from '../domain/league';

const toDay = (date: Date) => date.toISOString().slice(0, 10);

/** Adapter: LeagueRepository on Postgres through Prisma. */
export class PrismaLeagueRepository implements LeagueRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async list() {
    const rows = await this.prisma.league.findMany({
      orderBy: { position: 'asc' },
      include: {
        ranks: {
          include: {
            fighter: {
              select: {
                slug: true,
                name: true,
                shortName: true,
                country: true,
                photoUrl: true,
                photoAuthor: true,
                photoLicense: true,
                photoLicenseUrl: true,
                photoSourceUrl: true,
              },
            },
          },
        },
      },
    });
    return rows.map((league) => ({
      slug: league.slug,
      name: league.name,
      shortName: league.shortName,
      asOf: toDay(league.asOf),
      test: {
        fights: league.testedFights,
        favoriteWon: league.favoriteWon,
        since: league.testedSince,
      },
      divisions: toDivisions(
        league.ranks.map(({ fighter, ...r }) => ({
          division: r.division,
          rank: r.rank,
          // Whoever has a page keeps the name and the country of that page.
          name: fighter?.name ?? r.name,
          country: fighter?.country ?? r.country,
          page: fighter && {
            slug: fighter.slug,
            shortName: fighter.shortName,
            photo: photoOf(fighter),
          },
          elo: r.elo,
          margin: r.margin,
          wins: r.wins,
          losses: r.losses,
          draws: r.draws,
          lastFight: toDay(r.lastFight),
        })),
      ),
    }));
  }
}
