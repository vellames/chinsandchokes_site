import { describe, expect, it } from 'vitest';
import { aFighter, aRanked } from '../testing/in-memory-fight-repository';
import { mentioned, namedFighters } from './mentions';
import { toRankings } from './rating';

const fighter = (name: string, slug = name.toLowerCase().replace(/ /g, '-')) => ({ name, slug });
const names = (text: string, ...fighters: ReturnType<typeof fighter>[]) =>
  mentioned(text, fighters).map((f) => f.name);

describe('mentioned', () => {
  it('finds full names in the order of the story, even next to punctuation', () => {
    expect(
      names(
        "**Jon Jones** retired. José Aldo's didn't.",
        fighter('José Aldo'),
        fighter('Jon Jones'),
        fighter('Max Holloway'),
      ),
    ).toEqual(['Jon Jones', 'José Aldo']);
  });

  it("doesn't take part of a longer name for a fighter", () => {
    expect(names('Bo Lima won', fighter('Bo Li'))).toEqual([]);
    expect(names('Bo Lima lost to Bo Li', fighter('Bo Li'))).toEqual(['Bo Li']);
    expect(names('Ábel Cruz won', fighter('bel Cruz'))).toEqual([]);
  });

  it('leaves out single names and names two fighters share', () => {
    expect(
      names(
        'Rony met Bruno Silva',
        fighter('Rony'),
        fighter('Bruno Silva', 'bruno-silva'),
        fighter('Bruno Silva', 'bruno-silva-2'),
      ),
    ).toEqual([]);
  });
});

describe('namedFighters', () => {
  const index = [aFighter('Ana Alves'), aFighter('Bia Braga'), aFighter('Cia Costa')];
  const rankings = toRankings([aRanked('Bia Braga')], '2026-12-12');

  it('lists who the story names, with the place in our ranking when there is one', () => {
    const named = namedFighters('Bia Braga beat Ana Alves.', index, rankings, 5);

    expect(named.map((f) => [f.slug, f.ranked?.divisionRank ?? null])).toEqual([
      ['bia-braga', 1],
      ['ana-alves', null],
    ]);
  });

  it('stops at the limit and works before the first ratings import', () => {
    const named = namedFighters('Bia Braga beat Ana Alves and Cia Costa.', index, null, 2);

    expect(named.map((f) => f.slug)).toEqual(['bia-braga', 'ana-alves']);
    expect(named.every((f) => f.ranked === null)).toBe(true);
  });
});
