import { describe, expect, it } from 'vitest';
import { aFight, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { GetFightUseCase } from './get-fight.use-case';

describe('GetFightUseCase', () => {
  it('returns the fight and the rest of the card', async () => {
    const [one, two] = [aFight(), aFight()];
    const sut = new GetFightUseCase(new InMemoryFightRepository([one, two]));

    const result = await sut.execute({ eventSlug: 'ufc-1', fightSlug: one.slug });

    expect(result?.fight.id).toBe(one.id);
    expect(result?.more.map((f) => f.id)).toEqual([two.id]);
  });

  it('returns null for unknown or malformed addresses', async () => {
    const one = aFight();
    const sut = new GetFightUseCase(new InMemoryFightRepository([one]));

    await expect(sut.execute({ eventSlug: 'ufc-1', fightSlug: 'missing' })).resolves.toBeNull();
    await expect(sut.execute({ eventSlug: '../etc', fightSlug: one.slug })).resolves.toBeNull();
    await expect(sut.execute({ eventSlug: 'ufc-1', fightSlug: 'Not A Slug' })).resolves.toBeNull();
  });
});
