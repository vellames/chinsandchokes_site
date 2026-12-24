import { describe, expect, it } from 'vitest';
import { aFighter } from '../testing/in-memory-fight-repository';
import {
  longestReign,
  reignText,
  titleStretches,
  toEras,
  type TitleWin,
  type YearLeader,
} from './era';

const ANA = aFighter('Ana Alves');
const BIA = aFighter('Bia Braga');
const CIA = aFighter('Cia Costa');

const year = (
  y: number,
  first: [typeof ANA, number],
  second?: [typeof ANA, number],
  division = 'Lightweight',
): YearLeader[] => [
  { year: y, division, place: 1 as const, fighter: first[0], elo: first[1] },
  ...(second ? [{ year: y, division, place: 2 as const, fighter: second[0], elo: second[1] }] : []),
];

const title = (date: string, fighter: typeof ANA, division = 'Lightweight'): TitleWin => ({
  date,
  division,
  fighter,
});

describe('toEras', () => {
  it('reads each year: our No. 1, the lead over No. 2 and the last title-fight winner', () => {
    const [lightweight] = toEras(
      [...year(2020, [ANA, 2400], [BIA, 2250]), ...year(2021, [BIA, 2380])],
      [title('2019-05-01', BIA), title('2020-03-01', ANA), title('2022-01-01', CIA)],
    );

    expect(lightweight).toMatchObject({ slug: 'lightweight', name: 'Lightweight' });
    expect(lightweight?.years).toEqual([
      {
        year: 2020,
        first: { fighter: ANA, elo: 2400 },
        second: { fighter: BIA, elo: 2250 },
        lead: 150,
        belt: ANA,
        differs: false,
      },
      {
        year: 2021,
        first: { fighter: BIA, elo: 2380 },
        second: null,
        lead: null,
        belt: ANA,
        differs: true,
      },
    ]);
  });

  it('joins years in a row into reigns and calls three or more an era', () => {
    const [division] = toEras(
      [
        ...year(2018, [BIA, 2300]),
        ...year(2019, [ANA, 2350], [BIA, 2300]),
        ...year(2020, [ANA, 2500], [BIA, 2200]),
        ...year(2021, [ANA, 2450], [CIA, 2300]),
        ...year(2022, [CIA, 2400]),
        ...year(2024, [CIA, 2400]),
      ],
      [],
    );

    expect(division?.reigns.map((r) => [r.fighter.slug, r.from, r.to, r.years])).toEqual([
      ['bia-braga', 2018, 2018, 1],
      ['ana-alves', 2019, 2021, 3],
      ['cia-costa', 2022, 2022, 1],
      ['cia-costa', 2024, 2024, 1],
    ]);
    expect(division?.eras).toEqual([
      { fighter: ANA, from: 2019, to: 2021, years: 3, bestElo: 2500, widestLead: 300 },
    ]);
    expect(division?.longest?.fighter).toBe(ANA);
    expect(division?.widest).toMatchObject({ year: 2020, lead: 300 });
  });

  it('counts agreement only over the years that had a title-fight winner', () => {
    const [division] = toEras(
      [...year(2019, [ANA, 2300]), ...year(2020, [ANA, 2300]), ...year(2021, [ANA, 2300])],
      [title('2020-06-01', ANA), title('2021-06-01', BIA)],
    );

    expect(division?.years.map((y) => y.belt?.slug ?? null)).toEqual([
      null,
      'ana-alves',
      'bia-braga',
    ]);
    expect(division).toMatchObject({ compared: 2, agreed: 1 });
    expect(division?.belts.map((r) => [r.fighter.slug, r.from, r.to])).toEqual([
      ['ana-alves', 2020, 2020],
      ['bia-braga', 2021, 2021],
    ]);
  });

  it('keeps the known divisions, lightest first with the men before the women', () => {
    const eras = toEras(
      [
        ...year(2020, [ANA, 2000], undefined, "Women's Flyweight"),
        ...year(2020, [BIA, 2000], undefined, 'Heavyweight'),
        ...year(2020, [CIA, 2000], undefined, 'Open Weight'),
        ...year(2020, [CIA, 2000], undefined, 'Flyweight'),
      ],
      [],
    );

    expect(eras.map((e) => e.slug)).toEqual(['flyweight', 'heavyweight', 'womens-flyweight']);
  });
});

describe('reignText', () => {
  it('says how long a reign lasted and when', () => {
    expect(reignText({ fighter: ANA, from: 2018, to: 2020, years: 3 })).toBe(
      '3 years in a row, 2018 to 2020',
    );
    expect(reignText({ fighter: ANA, from: 2021, to: 2021, years: 1 })).toBe('1 year, 2021');
  });
});

describe('longestReign', () => {
  it('finds the longest reign across the divisions', () => {
    const eras = toEras(
      [
        ...year(2019, [ANA, 2300]),
        ...year(2020, [ANA, 2300]),
        ...year(2019, [BIA, 2300], undefined, 'Heavyweight'),
        ...year(2020, [BIA, 2300], undefined, 'Heavyweight'),
        ...year(2021, [BIA, 2300], undefined, 'Heavyweight'),
      ],
      [],
    );

    expect(longestReign(eras)).toMatchObject({
      division: { slug: 'heavyweight', name: 'Heavyweight' },
      reign: { fighter: BIA, years: 3 },
    });
    expect(longestReign([])).toBeNull();
  });
});

describe('titleStretches', () => {
  it('runs from a title-fight win to the day someone else won one in that division', () => {
    const stretches = titleStretches(
      [title('2022-10-22', ANA), title('2023-10-21', ANA), title('2025-06-28', BIA)],
      ANA.slug,
    );

    expect(stretches).toEqual([{ division: 'Lightweight', from: '2022-10-22', to: '2025-06-28' }]);
  });

  it('leaves the latest one open, and keeps each division apart', () => {
    const stretches = titleStretches(
      [
        title('2025-11-15', ANA, 'Welterweight'),
        title('2022-10-22', ANA),
        title('2025-06-28', BIA),
        title('2026-02-01', ANA),
      ],
      ANA.slug,
    );

    expect(stretches).toEqual([
      { division: 'Lightweight', from: '2022-10-22', to: '2025-06-28' },
      { division: 'Welterweight', from: '2025-11-15', to: null },
      { division: 'Lightweight', from: '2026-02-01', to: null },
    ]);
  });

  it('is empty for a fighter who never won a title fight', () => {
    expect(titleStretches([title('2022-10-22', ANA)], BIA.slug)).toEqual([]);
  });
});
