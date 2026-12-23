import { describe, expect, it } from 'vitest';
import { aProfile, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { GetFighterUseCase } from './get-fighter.use-case';

describe('GetFighterUseCase', () => {
  it('finds a fighter by address', async () => {
    const sut = new GetFighterUseCase(new InMemoryFightRepository([], [aProfile('Ana Alves')]));

    await expect(sut.execute({ slug: 'ana-alves' })).resolves.toMatchObject({ name: 'Ana Alves' });
  });

  it('returns null for an unknown or malformed address', async () => {
    const sut = new GetFighterUseCase(new InMemoryFightRepository([], [aProfile('Ana Alves')]));

    await expect(sut.execute({ slug: 'nobody' })).resolves.toBeNull();
    await expect(sut.execute({ slug: '../secrets' })).resolves.toBeNull();
  });
});
