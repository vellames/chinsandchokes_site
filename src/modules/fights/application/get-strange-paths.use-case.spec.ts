import { describe, expect, it } from 'vitest';
import {
  aFight,
  aFighter,
  aRanked,
  InMemoryFightRepository,
} from '../testing/in-memory-fight-repository';
import { GetStrangePathsUseCase } from './get-strange-paths.use-case';

const beat = (winner: string, loser: string) =>
  aFight({ fighters: { a: aFighter(winner), b: aFighter(loser) }, winner: 'a' });
const CHAIN = [
  beat('Holly Holm', 'Ronda Rousey'),
  beat('Ronda Rousey', 'Amanda Nunes'),
  beat('Amanda Nunes', 'Valentina Shevchenko'),
];

describe('GetStrangePathsUseCase', () => {
  it('lists the picked pairs that have a path, with who is in between', async () => {
    const { featured } = await new GetStrangePathsUseCase(
      new InMemoryFightRepository(CHAIN),
    ).execute();

    expect(
      featured.map(({ from, to, steps, through }) => [
        from.name,
        to.name,
        steps,
        through.map((f) => f.name),
      ]),
    ).toEqual([['Holly Holm', 'Valentina Shevchenko', 3, ['Ronda Rousey', 'Amanda Nunes']]]);
  });

  it('gives pairs of ranked fighters at least three wins apart for a surprise', async () => {
    const ranked = ['Holly Holm', 'Amanda Nunes', 'Valentina Shevchenko'].map((name, i) =>
      aRanked(name, { division: "Women's Bantamweight", divisionRank: i + 1 }),
    );

    const { surprises } = await new GetStrangePathsUseCase(
      new InMemoryFightRepository(CHAIN, [], ranked),
    ).execute();

    expect(surprises).toEqual([{ from: 'holly-holm', to: 'valentina-shevchenko' }]);
  });

  it('is empty before the first import', async () => {
    await expect(
      new GetStrangePathsUseCase(new InMemoryFightRepository()).execute(),
    ).resolves.toEqual({ featured: [], surprises: [] });
  });
});
