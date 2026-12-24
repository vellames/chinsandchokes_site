import { describe, expect, it } from 'vitest';
import { aFighter } from '../testing/in-memory-fight-repository';
import { anEraDivision } from '../testing/era-fixtures';
import {
  eraSummary,
  longestReign,
  reignStories,
  reignText,
  titleNote,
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
    expect(reignText({ fighter: ANA, from: 2018, to: 2020, years: 3 }, 'en')).toBe(
      '3 years in a row, 2018 to 2020',
    );
    expect(reignText({ fighter: ANA, from: 2021, to: 2021, years: 1 }, 'en')).toBe('1 year, 2021');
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

describe('reignStories', () => {
  const division = 'Lightweight';
  const CAIO = aFighter('Caio Costa');
  const lead = (year: number, fighter: typeof ANA, elo: number, second = elo - 100) => [
    { year, division, place: 1 as const, fighter, elo },
    { year, division, place: 2 as const, fighter: fighter === CAIO ? ANA : CAIO, elo: second },
  ];
  const [eras] = toEras(
    [
      ...lead(2015, BIA, 2000),
      ...lead(2016, ANA, 2300, 2250),
      ...lead(2017, ANA, 2400),
      ...lead(2018, ANA, 2500, 2200),
      ...lead(2019, BIA, 2380),
      ...lead(2020, BIA, 2390),
      ...lead(2021, CAIO, 2450),
    ],
    [
      { date: '2016-03-01', division, fighter: BIA },
      { date: '2017-03-01', division, fighter: ANA },
      { date: '2018-03-01', division, fighter: CAIO },
      { date: '2019-03-01', division, fighter: ANA },
      { date: '2021-03-01', division, fighter: CAIO },
    ],
  );
  const stories = reignStories(eras!);

  it('tells each reign, newest first, with its best Elo and widest lead', () => {
    expect(
      stories.map((s) => [s.fighter.name, s.from, s.to, s.era, s.bestElo, s.widestLead]),
    ).toEqual([
      ['Caio Costa', 2021, 2021, false, 2450, 100],
      ['Bia Braga', 2019, 2020, false, 2390, 100],
      ['Ana Alves', 2016, 2018, true, 2500, 300],
      ['Bia Braga', 2015, 2015, false, 2000, 100],
    ]);
    expect(stories[2]?.span.map((y) => y.year)).toEqual([2018, 2017, 2016]);
  });

  it('says who else had won the last title fight, and when', () => {
    expect(stories.map((item) => titleNote(item, 'en'))).toEqual([
      'The same fighter had won it.',
      'Someone else had won it every year: Ana Alves (2019, 2020).',
      'Someone else had won it in 2 of 3 years: Bia Braga (2016), Caio Costa (2018).',
      'No title fight in the division yet.',
    ]);
  });

  it('says when the title fights started inside a reign, or that one name was on both', () => {
    const [late] = toEras(
      [...lead(2015, ANA, 2000), ...lead(2016, ANA, 2100), ...lead(2017, BIA, 2200)],
      [
        { date: '2016-03-01', division, fighter: ANA },
        { date: '2017-03-01', division, fighter: ANA },
      ],
    );
    const [one] = toEras(
      [...lead(2015, ANA, 2000)],
      [{ date: '2015-03-01', division, fighter: BIA }],
    );
    const [same] = toEras(
      [...lead(2015, ANA, 2000), ...lead(2016, ANA, 2100)],
      [{ date: '2015-03-01', division, fighter: ANA }],
    );

    expect(reignStories(late!).map((item) => titleNote(item, 'en'))).toEqual([
      'Ana Alves had won it.',
      'The same fighter had won it from 2016. No title fight before that.',
    ]);
    expect(reignStories(one!).map((item) => titleNote(item, 'en'))).toEqual([
      'Bia Braga had won it.',
    ]);
    expect(reignStories(same!).map((item) => titleNote(item, 'en'))).toEqual([
      'The same fighter had won it, every year.',
    ]);
  });
});

describe('eraSummary', () => {
  it('counts the eras and names the latest No. 1 with the lead', () => {
    const division = anEraDivision();

    expect(eraSummary(division, 'en')).toBe(
      'One fighter was our No. 1 for three years in a row or more. The latest No. 1 is Bia Braga.',
    );
    expect(eraSummary({ ...division, eras: [] }, 'en')).toBe(
      'Nobody has been our No. 1 for three years in a row yet. The latest No. 1 is Bia Braga.',
    );
    expect(eraSummary({ ...division, eras: [...division.eras, ...division.eras] }, 'en')).toBe(
      'Two fighters were our No. 1 for three years in a row or more. The latest No. 1 is Bia Braga.',
    );
    expect(eraSummary({ ...division, years: division.years.slice(0, 3) }, 'en')).toBe(
      'One fighter was our No. 1 for three years in a row or more. The latest No. 1 is Ana Alves, 150 points ahead of our No. 2.',
    );
  });
});
