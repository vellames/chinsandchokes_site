import { describe, expect, it } from 'vitest';
import { aProfile, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { GetFighterIndexUseCase } from './get-fighter-index.use-case';

describe('GetFighterIndexUseCase', () => {
  it('lists every fighter with the last update', async () => {
    const sut = new GetFighterIndexUseCase(
      new InMemoryFightRepository([], [aProfile('Ana Alves')]),
    );

    const index = await sut.execute();

    expect(index).toHaveLength(1);
    expect(index[0]).toMatchObject({ slug: 'ana-alves', name: 'Ana Alves' });
    expect(index[0]?.updatedAt).toBeInstanceOf(Date);
  });
});
