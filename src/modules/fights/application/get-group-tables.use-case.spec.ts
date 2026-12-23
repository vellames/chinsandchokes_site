import { describe, expect, it } from 'vitest';
import {
  aFight,
  anElo,
  aProfile,
  aRanked,
  InMemoryFightRepository,
} from '../testing/in-memory-fight-repository';
import { GetGroupTablesUseCase } from './get-group-tables.use-case';

const roster = [
  aProfile('Ana Alves', { country: 'Brazil' }),
  aProfile('Bia Braga', { country: 'Brazil' }),
  aProfile('Cia Costa', { country: 'Japan / Brazil' }),
];
const ranked = [
  aRanked('Ana Alves', { divisionRank: 1 }),
  aRanked('Cia Costa', { divisionRank: 3 }),
];
// Ana Alves (a) reaches 1900 and Bia Braga (b) 1700, so both have a best number.
const fights = [aFight({ elo: anElo([1800, 1900], [1750, 1700]) })];

describe('GetGroupTablesUseCase', () => {
  it('lists every country in alphabetical order with its size', async () => {
    const sut = new GetGroupTablesUseCase(new InMemoryFightRepository(fights, roster, ranked));

    const tables = await sut.execute({ kind: 'country' });

    expect(tables.all).toEqual([
      { slug: 'brazil', name: 'Brazil', size: 3 },
      { slug: 'japan', name: 'Japan', size: 1 },
    ]);
  });

  it('ranks the countries by the points of their ranked fighters', async () => {
    const sut = new GetGroupTablesUseCase(new InMemoryFightRepository(fights, roster, ranked));

    const { today, asOf } = await sut.execute({ kind: 'country' });

    expect(today.map((s) => s.slug)).toEqual(['brazil', 'japan']);
    expect(asOf).not.toBeNull();
  });

  it('has no date before the first ratings import', async () => {
    const sut = new GetGroupTablesUseCase(new InMemoryFightRepository([], roster));

    const tables = await sut.execute({ kind: 'country' });

    expect(tables.asOf).toBeNull();
    expect(tables.all).toHaveLength(2);
  });
});
