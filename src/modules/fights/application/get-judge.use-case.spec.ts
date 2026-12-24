import { describe, expect, it } from 'vitest';
import { aCard, aFight, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { GetJudgeUseCase } from './get-judge.use-case';

const makeSut = (...fights: ReturnType<typeof aFight>[]) =>
  new GetJudgeUseCase(new InMemoryFightRepository(fights));

describe('GetJudgeUseCase', () => {
  it('gives the numbers of one judge next to the field', async () => {
    const view = await makeSut(aFight(), aFight()).execute({ slug: 'three' });

    expect(view?.tally).toMatchObject({
      judge: { slug: 'three', name: 'Three' },
      fights: 2,
      rounds: 6,
      alone: { same: 2, total: 6 },
    });
    expect(view?.field.alone).toEqual({ same: 2, total: 18 });
  });

  it("lists the judge's card on each split or majority decision, newest first", async () => {
    const event = { ...aFight().event, date: '2020-01-01' };
    const old = aFight({ event });
    const recent = aFight();
    const unanimous = aFight({
      method: 'decision_unanimous',
      scorecards: [aCard('One', 'bbb'), aCard('Two', 'bbb'), aCard('Three', 'bbb')],
    });

    const view = await makeSut(old, unanimous, recent).execute({ slug: 'three' });

    expect(view?.split.map(({ fight, card }) => [fight.id, card])).toEqual([
      [recent.id, { a: 29, b: 28 }],
      [old.id, { a: 29, b: 28 }],
    ]);
  });

  it('is null for a judge we do not have', async () => {
    await expect(makeSut(aFight()).execute({ slug: 'nobody' })).resolves.toBeNull();
  });
});
