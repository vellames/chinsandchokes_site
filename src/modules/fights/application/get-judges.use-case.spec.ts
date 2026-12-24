import { describe, expect, it } from 'vitest';
import { aCard, aFight, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { GetJudgesUseCase } from './get-judges.use-case';

const makeSut = (...fights: ReturnType<typeof aFight>[]) =>
  new GetJudgesUseCase(new InMemoryFightRepository(fights));

describe('GetJudgesUseCase', () => {
  it('lists only the judges with enough fights to say something', async () => {
    const regulars = Array.from({ length: 50 }, () => aFight());
    const guest = aFight({
      scorecards: [aCard('One', 'abb'), aCard('Two', 'abb'), aCard('Guest', 'abb')],
    });

    const { judges, total } = await makeSut(...regulars, guest).execute();

    expect(judges.map((t) => [t.judge.name, t.fights])).toEqual([
      ['One', 51],
      ['Two', 51],
      ['Three', 50],
    ]);
    expect(total).toBe(4);
  });

  it('adds up every judge for the field, the guests too', async () => {
    const { field, fights, rounds } = await makeSut(aFight()).execute();

    // Rounds 1 and 3 are unanimous or 2-1: of 18 comparisons, 4 differ (round 2 and round 3 of judge Three).
    expect(field.peers).toEqual({ same: 14, total: 18 });
    expect(field.alone).toEqual({ same: 1, total: 9 });
    expect({ fights, rounds }).toEqual({ fights: 1, rounds: 3 });
  });

  it('is empty before the first import', async () => {
    await expect(makeSut().execute()).resolves.toMatchObject({ judges: [], total: 0, fights: 0 });
  });
});
