import { describe, expect, it } from 'vitest';
import type { StyleTotals } from '../domain/style';
import { aStyle } from '../testing/style-fixtures';
import { GetSimilarFightersUseCase } from './get-similar-fighters.use-case';

const source = (styles: readonly StyleTotals[]) => ({ listStyles: async () => styles });
const at = (name: string, ground: number, over: Parameters<typeof aStyle>[1] = {}) =>
  aStyle(name, { ground, distance: 3000 - ground, ...over });
const ANA = at('Ana Alves', 2000, { team: 'American Kickboxing Academy' });
const NEAR = at('Bia Braga', 1950, { best: 1700 });
const STAR = at('Cia Costa', 1900, { best: 2300 });
const NEXT = at('Duda Dias', 1700, { best: 2200 });
const MATE = at('Eva Elis', 300, { best: 2500, team: 'AKA (American Kickboxing Academy)' });
const RIVAL = at('Fia Faro', 100, { best: 2600 });
const ALL = [RIVAL, MATE, NEXT, STAR, NEAR, ANA];

const similar = (styles: readonly StyleTotals[], over: object = {}) =>
  new GetSimilarFightersUseCase(source(styles)).execute({
    slug: 'ana-alves',
    everyone: false,
    limit: 2,
    ...over,
  });
const slugs = (list: readonly { fighter: { slug: string } }[] = []) =>
  list.map((s) => s.fighter.slug);

describe('GetSimilarFightersUseCase', () => {
  it('opens with the closest star and goes on with the next ones', async () => {
    const page = await similar(ALL);

    expect(page?.hero.fighter.slug).toBe('cia-costa');
    expect(page?.hero.star).toBe(true);
    expect(slugs(page?.list)).toEqual(['duda-dias', 'eva-elis']);
    expect(page?.lines).toHaveLength(7);
    expect(page?.women).toBe(true);
  });

  it('can list everyone, the closest first', async () => {
    expect(slugs((await similar(ALL, { everyone: true }))?.list)).toEqual([
      'bia-braga',
      'cia-costa',
    ]);
  });

  it('asks about the best teammate, or else the best of the division, when not on the page yet', async () => {
    const [mate, rival] = [
      await similar(ALL, { limit: 1 }),
      await similar(
        ALL.filter((s) => s !== MATE),
        { limit: 1 },
      ),
    ];

    expect(mate?.about?.fighter.slug).toBe('eva-elis');
    expect(mate?.about?.gaps).toHaveLength(2);
    expect(rival?.about?.fighter.slug).toBe('fia-faro');
    expect((await similar(ALL, { limit: 9 }))?.about).toBeNull();
  });

  it('opens with the closest of all when there is no star', async () => {
    const page = await similar([ANA, NEAR]);

    expect(page?.hero).toMatchObject({ fighter: { slug: 'bia-braga' }, star: false });
    expect(page?.list).toEqual([]);
  });

  it('has nothing on someone we saw too little of, or with nobody to compare', async () => {
    expect(await similar([STAR])).toBeNull();
    expect(await similar([ANA])).toBeNull();
  });
});
