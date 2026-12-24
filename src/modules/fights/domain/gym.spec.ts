import { describe, expect, it } from 'vitest';
import { type Gym, gymsSchema, stints, teamsOn, teamText, yearsText } from './gym';

const gym = (
  name: string,
  from: number | null,
  to: number | null,
  over: Partial<Gym> = {},
): Gym => ({ name, from, to, current: false, main: false, seen: null, ...over });
const on = (gyms: Gym[], date: string) =>
  teamsOn(stints(gyms), date).map((item) => teamText(item, 'en'));

describe('teamsOn', () => {
  const career = [
    gym('Gladiators Academy', null, 2012),
    gym('American Top Team', 2012, null, { current: true }),
  ];

  it('finds the gym of the year', () => {
    expect(on(career, '2019-04-13')).toEqual(['American Top Team']);
  });

  it('says when the move was in the year of the fight', () => {
    expect(on(career, '2012-05-15')).toEqual([
      'American Top Team (joined that year)',
      'Gladiators Academy (left that year)',
    ]);
    expect(on([gym('A', 2015, 2015)], '2015-01-01')).toEqual(['A']);
  });

  it('stays silent when nobody knows', () => {
    expect(on(career, '2010-01-01')).toEqual([]);
    expect(on([gym('A', null, null, { current: true })], '2020-01-01')).toEqual([]);
    // Left, but nobody says when.
    expect(on([gym('A', 2017, null)], '2019-01-01')).toEqual([]);
  });

  it('uses the year of a report about a gym', () => {
    const seen = [gym('A', null, null, { current: true, seen: 2025 })];
    expect(on(seen, '2026-01-01')).toEqual(['A']);
    expect(on(seen, '2024-01-01')).toEqual([]);
    const gone = [gym('A', null, null, { seen: 2016 })];
    expect(['2015-01-01', '2016-01-01', '2017-01-01'].map((d) => on(gone, d).length)).toEqual([
      0, 1, 0,
    ]);
  });

  it('puts the sure ones first', () => {
    expect(on([gym('A', 2010, 2016), gym('B', 2012, 2020)], '2016-01-01')).toEqual([
      'B',
      'A (left that year)',
    ]);
    expect(
      on(
        [gym('A', 2010, 2018, { main: true }), gym('B', 2012, 2020), gym('C', 2013, 2020)],
        '2016-01-01',
      ),
    ).toEqual(['A', 'C', 'B']);
  });
});

describe('stints', () => {
  it('joins two spellings of one gym', () => {
    const stays = stints([
      gym('AKA (American Kickboxing Academy)', null, null, { current: true }),
      gym('American Kickboxing Academy', 2012, 2020),
    ]);
    expect(stays.map((s) => [s.name, yearsText(s, 'en')])).toEqual([
      ['American Kickboxing Academy', '2012 to 2020'],
    ]);
  });

  it('joins stays that overlap and keeps a return apart', () => {
    expect(
      stints([gym('A', 2010, 2014), gym('A', 2013, 2016)]).map((item) => yearsText(item, 'en')),
    ).toEqual(['2010 to 2016']);
    expect(
      stints([gym('A', 2006, 2011), gym('A', 2014, null, { current: true })]).map((item) =>
        yearsText(item, 'en'),
      ),
    ).toEqual(['2006 to 2011', 'Since 2014']);
    expect(
      stints([gym('A', 2010, 2014), gym('A', 2012, null, { current: true })]).map((item) =>
        yearsText(item, 'en'),
      ),
    ).toEqual(['Since 2010']);
  });

  it('drops a report from inside a stay it knows', () => {
    expect(
      stints([gym('A', 2010, 2014), gym('A', null, null, { seen: 2012 })]).map((item) =>
        yearsText(item, 'en'),
      ),
    ).toEqual(['2010 to 2014']);
    expect(
      stints([gym('A', null, null, { seen: 2009 }), gym('A', 2010, 2014)]).map((item) =>
        yearsText(item, 'en'),
      ),
    ).toEqual(['There in 2009', '2010 to 2014']);
  });

  it('orders by year, with the undated last', () => {
    expect(
      stints([gym('C', null, null), gym('B', 2015, null), gym('A', null, 2012)]).map((s) => s.name),
    ).toEqual(['A', 'B', 'C']);
  });
});

it('refuses a stay that ends before it starts', () => {
  expect(gymsSchema.safeParse([gym('A', 2015, 2012)]).success).toBe(false);
});
