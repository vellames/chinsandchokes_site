import { describe, expect, it } from 'vitest';
import { aFight, aFighter, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { GetErasUseCase } from './get-eras.use-case';

const ANA = aFighter('Ana Alves');
const BIA = aFighter('Bia Braga');

describe('GetErasUseCase', () => {
  it('puts the leaders of each year next to the title fights of the division', async () => {
    const sut = new GetErasUseCase(
      new InMemoryFightRepository(
        [
          aFight({ isTitle: true, winner: 'b', fighters: { a: ANA, b: BIA } }),
          aFight({ isTitle: true, winner: null, method: 'draw' }),
          aFight({ winner: 'a' }),
        ],
        [],
        [],
        [
          { year: 2026, division: 'Lightweight', place: 1, fighter: ANA, elo: 2300 },
          { year: 2026, division: 'Lightweight', place: 2, fighter: BIA, elo: 2200 },
        ],
      ),
    );

    const eras = await sut.execute();

    expect(eras).toHaveLength(1);
    expect(eras[0]?.years).toEqual([
      {
        year: 2026,
        first: { fighter: ANA, elo: 2300 },
        second: { fighter: BIA, elo: 2200 },
        lead: 100,
        belt: BIA,
        differs: true,
      },
    ]);
  });

  it('has nothing before the first ratings', async () => {
    await expect(new GetErasUseCase(new InMemoryFightRepository()).execute()).resolves.toEqual([]);
  });
});
