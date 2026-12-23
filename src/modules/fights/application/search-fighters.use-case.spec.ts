import { describe, expect, it } from 'vitest';
import { aProfile, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { SearchFightersUseCase } from './search-fighters.use-case';

describe('SearchFightersUseCase', () => {
  const sut = new SearchFightersUseCase(
    new InMemoryFightRepository([], [aProfile('Bia Braga'), aProfile('Ana Alves')]),
  );

  it('lists everyone in alphabetical order', async () => {
    const page = await sut.execute({ name: null, letter: null, page: 1 });

    expect(page?.items.map((f) => f.name)).toEqual(['Ana Alves', 'Bia Braga']);
  });

  it('filters by part of the name or by first letter', async () => {
    const byName = await sut.execute({ name: 'braga', letter: null, page: 1 });
    const byLetter = await sut.execute({ name: null, letter: 'a', page: 1 });

    expect(byName?.total).toBe(1);
    expect(byLetter?.total).toBe(1);
  });

  it('refuses pages past the end', async () => {
    await expect(sut.execute({ name: null, letter: null, page: 2 })).resolves.toBeNull();
  });
});
