import { describe, expect, it } from 'vitest';
import { InMemoryLeagueRepository } from '../testing/in-memory-leagues';
import { aLeague, aLeagueFighter } from '../testing/league-fixtures';
import { GetLeaguesUseCase } from './get-leagues.use-case';

describe('GetLeaguesUseCase', () => {
  it('keeps the order of the promotions and cuts every division at the top asked for', async () => {
    const fighters = [1, 2, 3].map((rank) => aLeagueFighter(`No. ${rank}`, { rank }));
    const sut = new GetLeaguesUseCase(
      new InMemoryLeagueRepository([
        aLeague('PFL', { divisions: [{ name: 'Heavyweight', fighters }] }),
        aLeague('KSW'),
      ]),
    );

    const result = await sut.execute({ top: 2 });

    expect(result.map((l) => l.shortName)).toEqual(['PFL', 'KSW']);
    expect(result[0]?.divisions[0]?.fighters.map((f) => f.name)).toEqual(['No. 1', 'No. 2']);
  });
});
