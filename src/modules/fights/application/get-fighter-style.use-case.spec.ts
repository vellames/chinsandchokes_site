import { describe, expect, it } from 'vitest';
import type { StyleTotals } from '../domain/style';
import { aStyle } from '../testing/style-fixtures';
import { GetFighterStyleUseCase } from './get-fighter-style.use-case';

const at = (name: string, ground: number, best: number | null = null) =>
  aStyle(name, { ground, distance: 3000 - ground, best });
const ANA = at('Ana Alves', 2000);
const NEAR = at('Bia Braga', 1950, 1700);
const STAR = at('Cia Costa', 1900, 2300);
const ALL = [STAR, NEAR, ANA];

describe('GetFighterStyleUseCase', () => {
  const style = (styles: readonly StyleTotals[]) =>
    new GetFighterStyleUseCase({ listStyles: async () => styles }).execute('ana-alves');

  it('gives the map and the closest star', async () => {
    const output = await style(ALL);

    expect(output?.map.onGround).toBe('more');
    expect(output?.closest).toMatchObject({ fighter: { slug: 'cia-costa' }, star: true });
  });

  it('gives the map alone when there is nobody to compare', async () => {
    expect((await style([ANA]))?.closest).toBeNull();
  });

  it('has nothing on someone we saw too little of', async () => {
    expect(await style([STAR])).toBeNull();
  });
});
