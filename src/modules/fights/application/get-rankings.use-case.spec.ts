import { describe, expect, it } from 'vitest';
import { aRanked, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { GetRankingsUseCase } from './get-rankings.use-case';

describe('GetRankingsUseCase', () => {
  it('is null before the first ratings import', async () => {
    const sut = new GetRankingsUseCase(new InMemoryFightRepository());

    await expect(sut.execute()).resolves.toBeNull();
  });

  it('groups the ranked fighters by division', async () => {
    const sut = new GetRankingsUseCase(
      new InMemoryFightRepository(
        [],
        [],
        [
          aRanked('Ana Alves', { division: 'Lightweight', divisionRank: 1 }),
          aRanked('Bia Braga', { division: 'Bantamweight', divisionRank: 1, poundForPoundRank: 2 }),
        ],
      ),
    );

    const rankings = await sut.execute();

    expect(rankings?.divisions.map((d) => d.name).sort()).toEqual(['Bantamweight', 'Lightweight']);
  });
});
