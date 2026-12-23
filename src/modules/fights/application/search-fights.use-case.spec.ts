import { describe, expect, it } from 'vitest';
import { aFight, aFighter, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { FIGHT_PAGE_SIZE, SearchFightsUseCase } from './search-fights.use-case';

describe('SearchFightsUseCase', () => {
  it('combines name and filter, and refuses pages past the end', async () => {
    const finish = aFight({
      method: 'ko_tko',
      aiDisagrees: false,
      fighters: { a: aFighter('Max Holloway'), b: aFighter('Rob Font') },
    });
    const sut = new SearchFightsUseCase(
      new InMemoryFightRepository([
        finish,
        ...Array.from({ length: FIGHT_PAGE_SIZE }, () => aFight()),
      ]),
    );

    const finishes = await sut.execute({ name: 'holloway', filter: 'finishes', page: 1 });
    const decisions = await sut.execute({ name: 'holloway', filter: 'decisions', page: 1 });
    const second = await sut.execute({ name: null, filter: 'all', page: 2 });

    expect(finishes?.items.map((f) => f.id)).toEqual([finish.id]);
    expect(decisions?.total).toBe(0);
    expect(second?.items).toHaveLength(1);
    await expect(sut.execute({ name: null, filter: 'all', page: 3 })).resolves.toBeNull();
  });
});
