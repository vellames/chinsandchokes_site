import { describe, expect, it } from 'vitest';
import {
  aFight,
  anElo,
  aProfile,
  aRanked,
  InMemoryFightRepository,
} from '../testing/in-memory-fight-repository';
import { GetGroupUseCase } from './get-group.use-case';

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

describe('GetGroupUseCase', () => {
  const sut = new GetGroupUseCase(new InMemoryFightRepository(fights, roster, ranked));

  it('shows who is ranked today and the best ever, up to the limit', async () => {
    const brazil = await sut.execute({ kind: 'country', slug: 'brazil', limit: 1 });

    expect(brazil).toMatchObject({ slug: 'brazil', name: 'Brazil', size: 3 });
    expect(brazil?.men.best.map((f) => f.slug)).toEqual(['ana-alves']);
    expect(brazil?.men.total).toBe(2);
    expect(brazil?.today?.slug).toBe('brazil');
  });

  it('returns null for a country without a page', async () => {
    await expect(sut.execute({ kind: 'country', slug: 'atlantis', limit: 5 })).resolves.toBeNull();
  });
});
