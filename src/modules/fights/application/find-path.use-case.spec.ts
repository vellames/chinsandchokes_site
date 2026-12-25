import { describe, expect, it } from 'vitest';
import { aFight, aFighter, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { FindPathUseCase } from './find-path.use-case';

const beat = (winner: string, loser: string) =>
  aFight({ fighters: { a: aFighter(loser), b: aFighter(winner) }, winner: 'b' });
const run = (from: string, to: string, ...fights: ReturnType<typeof aFight>[]) =>
  new FindPathUseCase(new InMemoryFightRepository(fights)).execute({ from, to });

describe('FindPathUseCase', () => {
  const [first, second] = [beat('Ana Alves', 'Bia Braga'), beat('Bia Braga', 'Cia Costa')];

  it('gives the fights of the path in order', async () => {
    const { fights, met } = await run('ana-alves', 'cia-costa', second, first);

    expect(fights?.map((f) => f.id)).toEqual([first.id, second.id]);
    expect(met).toBe(false);
  });

  it('knows when the two really fought, whoever won', async () => {
    const draw = aFight({
      fighters: { a: aFighter('Cia Costa'), b: aFighter('Ana Alves') },
      winner: null,
      method: 'draw',
    });

    expect((await run('ana-alves', 'cia-costa', first, second, draw)).met).toBe(true);
  });

  it('has no fights when no chain of wins gets there', async () => {
    expect(await run('cia-costa', 'ana-alves', first, second)).toEqual({
      fights: null,
      met: false,
    });
  });
});
