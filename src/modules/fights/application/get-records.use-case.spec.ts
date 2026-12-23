import { describe, expect, it } from 'vitest';
import { aFight, anElo, InMemoryFightRepository, UFC } from '../testing/in-memory-fight-repository';
import { GetRecordsUseCase } from './get-records.use-case';

const event = (slug: string, date: string) => ({
  slug,
  name: slug,
  date,
  venue: null,
  city: null,
  promotion: UFC,
});

const makeSut = (...fights: ReturnType<typeof aFight>[]) =>
  new GetRecordsUseCase(new InMemoryFightRepository(fights));

describe('GetRecordsUseCase', () => {
  it('lists upsets widest gap first and ignores favorites, draws and newcomers', async () => {
    const small = aFight({ winner: 'a', elo: anElo([1500, 1600], [1600, 1500]) });
    const big = aFight({ winner: 'b', elo: anElo([2000, 1800], [1500, 1700]) });
    const others = [
      aFight({ winner: 'a', elo: anElo([1700, 1710], [1500, 1490]) }),
      aFight({ winner: null, method: 'draw', elo: anElo([1700, 1690], [1500, 1510]) }),
      aFight({ winner: 'a', elo: anElo([1500, 1700], [2100, 1900], {}, 3) }),
      aFight({ winner: 'a', elo: null }),
    ];

    const { upsets } = await makeSut(small, ...others, big).execute();

    expect(upsets.map((f) => f.id)).toEqual([big.id, small.id]);
  });

  it("reads each fighter's last fight of the year, not the best night", async () => {
    const night = (date: string, a: number, b: number) =>
      aFight({ event: event(date, date), elo: anElo([1500, a], [1500, b]) });

    const { years } = await makeSut(
      night('2024-03-01', 1900, 1500),
      night('2024-11-01', 1600, 1700),
      night('2025-02-01', 1800, 1650),
    ).execute();

    expect(years.map(({ date, elo }) => [date, elo])).toEqual([
      ['2025-02-01', 1800],
      ['2024-11-01', 1700],
    ]);
  });
});
