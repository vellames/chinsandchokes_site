import { describe, expect, it } from 'vitest';
import { aFight, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { GetFightIndexUseCase } from './get-fight-index.use-case';

describe('GetFightIndexUseCase', () => {
  it('lists the address and last update of every fight', async () => {
    const fight = aFight();
    const sut = new GetFightIndexUseCase(new InMemoryFightRepository([fight]));

    await expect(sut.execute()).resolves.toEqual([
      { eventSlug: 'ufc-1', slug: fight.slug, updatedAt: fight.updatedAt },
    ]);
  });
});
