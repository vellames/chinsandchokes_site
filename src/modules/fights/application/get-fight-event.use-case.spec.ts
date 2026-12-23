import { describe, expect, it } from 'vitest';
import { aFight, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { GetFightEventUseCase } from './get-fight-event.use-case';

describe('GetFightEventUseCase', () => {
  it('returns the event with its card', async () => {
    const sut = new GetFightEventUseCase(new InMemoryFightRepository([aFight(), aFight()]));

    const result = await sut.execute({ slug: 'ufc-1' });

    expect(result?.event.name).toBe('UFC 1');
    expect(result?.fights).toHaveLength(2);
  });

  it('returns null for an unknown or malformed address', async () => {
    const sut = new GetFightEventUseCase(new InMemoryFightRepository([aFight()]));

    await expect(sut.execute({ slug: 'nope' })).resolves.toBeNull();
    await expect(sut.execute({ slug: '../etc' })).resolves.toBeNull();
  });
});
