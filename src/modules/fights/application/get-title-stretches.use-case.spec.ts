import { describe, expect, it } from 'vitest';
import { aFight, aFighter, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { GetTitleStretchesUseCase } from './get-title-stretches.use-case';

const ANA = aFighter('Ana Alves');
const BIA = aFighter('Bia Braga');

describe('GetTitleStretchesUseCase', () => {
  it('says when the fighter was the last to win a title fight of a division', async () => {
    const fight = aFight({ isTitle: true, winner: 'a', fighters: { a: ANA, b: BIA } });
    const sut = new GetTitleStretchesUseCase(new InMemoryFightRepository([fight]));

    const stretches = await sut.execute({ slug: ANA.slug });

    expect(stretches).toEqual([{ division: fight.weightClass, from: fight.event.date, to: null }]);
    expect(await sut.execute({ slug: BIA.slug })).toEqual([]);
  });
});
