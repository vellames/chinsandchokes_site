import { describe, expect, it } from 'vitest';
import {
  aFight,
  anElo,
  aRanked,
  InMemoryFightRepository,
} from '../testing/in-memory-fight-repository';
import { GetRankingTrailsUseCase } from './get-ranking-trails.use-case';

const on = (date: string, elo: ReturnType<typeof anElo>) =>
  aFight({ event: { ...aFight().event, date }, elo });

describe('GetRankingTrailsUseCase', () => {
  it('follows the Elo of the ranked over the three years before the last fight we have', async () => {
    const fights = [
      on('2026-05-09', anElo([1600, 1570], [1540, 1580])),
      on('2024-01-01', anElo([1500, 1600], [1500, 1540])),
      on('2023-05-08', anElo([1400, 1500], [1450, 1500])),
    ];
    const sut = new GetRankingTrailsUseCase(
      new InMemoryFightRepository(fights, [], [aRanked('Bia Braga')]),
    );

    const trails = await sut.execute();

    expect(trails).toEqual({ 'bia-braga': [1500, 1540, 1580] });
  });

  it('has nothing to draw before the first ratings', async () => {
    const sut = new GetRankingTrailsUseCase(new InMemoryFightRepository());

    await expect(sut.execute()).resolves.toEqual({});
  });
});
