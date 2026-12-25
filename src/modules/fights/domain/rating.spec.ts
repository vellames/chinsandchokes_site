import { describe, expect, it } from 'vitest';
import { aRanked } from '../testing/in-memory-fight-repository';
import {
  difference,
  divisionSlug,
  isChampion,
  leads,
  officialFact,
  officialLine,
  officialPlace,
  rivals,
  signed,
  toRankings,
  toTrails,
  winChance,
} from './rating';

describe('toRankings', () => {
  const heavy = aRanked('Hugo Heavy', {
    division: 'Heavyweight',
    divisionRank: 1,
    poundForPoundRank: 2,
  });
  const fly = aRanked('Fred Fly', { division: 'Flyweight', divisionRank: 1, poundForPoundRank: 1 });
  const second = aRanked('Sam Second', {
    division: 'Flyweight',
    divisionRank: 2,
    poundForPoundRank: 3,
  });
  const woman = aRanked('Wanda Win', {
    division: "Women's Flyweight",
    divisionRank: 1,
    poundForPoundRank: 1,
  });
  const rankings = toRankings([heavy, second, woman, fly], '2026-12-12');
  const names = (tables: typeof rankings.divisions) =>
    tables.map((t) => [t.slug, t.fighters.map((f) => f.fighter.name)]);

  it('orders the divisions by weight, men first, and each list by rank', () => {
    expect(names(rankings.divisions)).toEqual([
      ['flyweight', ['Fred Fly', 'Sam Second']],
      ['heavyweight', ['Hugo Heavy']],
      ['womens-flyweight', ['Wanda Win']],
    ]);
  });

  it('keeps men and women in separate pound for pound lists, and leaves empty ones out', () => {
    expect(names(rankings.poundForPound)).toEqual([
      ['pound-for-pound', ['Fred Fly', 'Hugo Heavy', 'Sam Second']],
      ['womens-pound-for-pound', ['Wanda Win']],
    ]);
    expect(toRankings([fly], '2026-12-12').poundForPound).toHaveLength(1);
  });
});

describe('rivals', () => {
  const four = ['Ana Alves', 'Bia Braga', 'Cris Costa', 'Duda Dias'].map((name, i) =>
    aRanked(name, { divisionRank: i + 1, poundForPoundRank: i + 1 }),
  );
  const rankings = toRankings(four, '2026-12-12');
  const near = (i: number) =>
    rivals(rankings, four[i]?.fighter.slug ?? '', 2)?.around.map((f) => f.divisionRank);

  it('picks the closest places, the one above first, and looks one way at either end', () => {
    expect([near(0), near(1), near(3)]).toEqual([
      [2, 3],
      [1, 3],
      [3, 2],
    ]);
  });

  it('has nothing for a fighter outside the ranking', () => {
    expect(rivals(rankings, 'nobody', 2)).toBeNull();
    expect(rivals(null, 'nobody', 2)).toBeNull();
  });
});

describe("the UFC's own ranking", () => {
  const at = (division: string, rank: number) => ({ division, rank, asOf: '2026-12-12' });

  it('reads the place in our division first, then the best one elsewhere', () => {
    expect(officialLine([at('Lightweight', 0)], 'Lightweight', 'en')).toBe('UFC champion');
    expect(officialLine([at('Featherweight', 2), at('Lightweight', 4)], 'Lightweight', 'en')).toBe(
      'UFC No. 4',
    );
    expect(
      officialLine([at('Heavyweight', 2), at('Light Heavyweight', 1)], 'Middleweight', 'en'),
    ).toBe('UFC No. 1 at Light Heavyweight');
    expect(officialLine([], 'Lightweight', 'en')).toBeNull();
    expect([
      isChampion([at('Lightweight', 1)]),
      isChampion([at('Lightweight', 1), at('Welterweight', 0)]),
    ]).toEqual([false, true]);
  });

  it('says the same place without the UFC, for a row that already names it', () => {
    expect(officialPlace([at('Lightweight', 0)], 'Lightweight', 'en')).toBe('Champion');
    expect(officialPlace([at('Lightweight', 4)], 'Lightweight', 'en')).toBe('No. 4');
    expect(officialPlace([at('Light Heavyweight', 1)], 'Middleweight', 'en')).toBe(
      'No. 1 at Light Heavyweight',
    );
    expect(officialPlace([], 'Lightweight', 'en')).toBeNull();
  });

  it('tells the place, and every other division the UFC ranks the fighter in', () => {
    expect(officialFact([at('Lightweight', 0)], 'Lightweight', 'en')).toEqual({
      value: 'Champion',
      label: "in the UFC's own ranking",
    });
    expect(
      officialFact([at('Featherweight', 2), at('Lightweight', 4)], 'Lightweight', 'en'),
    ).toEqual({
      value: 'No. 4',
      label: "in the UFC's own ranking, No. 2 at Featherweight",
    });
    expect(officialFact([at('Lightweight', 3)], 'Featherweight', 'en')).toEqual({
      value: 'No. 3',
      label: "at Lightweight, in the UFC's own ranking",
    });
    expect(officialFact([], 'Lightweight', 'en').value).toBe('Not ranked');
  });

  it('dates the lists', () => {
    expect(
      toRankings(
        [aRanked('Ana Alves'), aRanked('Bia Braga', { official: [at('Lightweight', 3)] })],
        '2026-12-15',
      ).officialAsOf,
    ).toBe('2026-12-12');
  });
});

describe('text', () => {
  it('signs a change and makes addresses', () => {
    expect([12, -7, 0].map(signed)).toEqual(['+12', '−7', '0']);
    expect(difference({ before: 1500, after: 1651 })).toBe(151);
    expect(divisionSlug("Women's Light Heavyweight")).toBe('womens-light-heavyweight');
  });
});

describe('winChance', () => {
  it('is even at the same number, ten to one 725 points up, and mirrored', () => {
    expect(winChance(1500, 1500)).toBe(0.5);
    expect(winChance(2225, 1500)).toBeCloseTo(10 / 11);
    expect(winChance(1500, 1700) + winChance(1700, 1500)).toBeCloseTo(1);
  });
});

describe('leads', () => {
  it("measures each division's No. 1 against its No. 2, widest gap first", () => {
    const rankings = toRankings(
      [
        aRanked('Ana Alves', { elo: 2500, divisionRank: 1 }),
        aRanked('Bia Braga', { elo: 2460, divisionRank: 2 }),
        aRanked('Cia Costa', { elo: 2300, divisionRank: 3 }),
        aRanked('Hugo Heavy', { elo: 2600, division: 'Heavyweight', divisionRank: 1 }),
        aRanked('Ivo Iron', { elo: 2300, division: 'Heavyweight', divisionRank: 2 }),
        aRanked('Fred Fly', { division: 'Flyweight', divisionRank: 1 }),
      ],
      '2026-12-12',
    );

    expect(
      leads(rankings).map((l) => [
        l.table.slug,
        l.first.fighter.name,
        l.second.fighter.name,
        l.lead,
      ]),
    ).toEqual([
      ['heavyweight', 'Hugo Heavy', 'Ivo Iron', 300],
      ['lightweight', 'Ana Alves', 'Bia Braga', 40],
    ]);
    expect(leads(null)).toEqual([]);
  });
});

describe('toTrails', () => {
  it("joins each fighter's nights into one line that starts before the first of them", () => {
    const trails = toTrails([
      { slug: 'ana-alves', before: 1500, after: 1550 },
      { slug: 'bia-braga', before: 1700, after: 1650 },
      { slug: 'ana-alves', before: 1552, after: 1600 },
    ]);

    expect(trails).toEqual({ 'ana-alves': [1500, 1550, 1600], 'bia-braga': [1700, 1650] });
  });
});
