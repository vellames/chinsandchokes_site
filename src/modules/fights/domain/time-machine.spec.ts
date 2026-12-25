import { describe, expect, it } from 'vitest';
import { aFighter } from '../testing/in-memory-fight-repository';
import {
  type DayLeader,
  futureLeaders,
  leaderRuns,
  moveMonth,
  parseDay,
  sameDayEachYear,
  sinceThen,
} from './time-machine';

const leader = (day: string, name: string): DayLeader => ({
  day,
  fighter: aFighter(name),
  elo: 2000,
});

describe('days', () => {
  it('reads a day that exists and nothing else', () => {
    expect(parseDay('2020-07-09')).toBe('2020-07-09');
    expect(['2020-02-30', '2020-7-9', 'soon', '', undefined, ['2020-07-09']].map(parseDay)).toEqual(
      Array(6).fill(null),
    );
  });

  it('moves a month and stays inside the shorter one', () => {
    expect(moveMonth('2020-07-09', 1)).toBe('2020-08-09');
    expect(moveMonth('2020-01-09', -1)).toBe('2019-12-09');
    expect(moveMonth('2021-01-31', 1)).toBe('2021-02-28');
  });

  it('gives the same day of every year between two days', () => {
    expect(sameDayEachYear('2020-07-09', '2018-08-01', '2021-07-08')).toEqual([
      '2019-07-09',
      '2020-07-09',
    ]);
    expect(sameDayEachYear('2020-02-29', '2019-01-01', '2021-12-31')).toEqual([
      '2019-02-28',
      '2020-02-29',
      '2021-02-28',
    ]);
  });
});

describe('leaderRuns', () => {
  it('joins the years in a row with the same No. 1, oldest first', () => {
    const runs = leaderRuns([
      leader('2020-07-09', 'Bia Braga'),
      leader('2018-07-09', 'Ana Alves'),
      leader('2019-07-09', 'Ana Alves'),
      leader('2021-07-09', 'Ana Alves'),
    ]);

    expect(runs.map((r) => [r.fighter.name, r.from, r.to, r.years])).toEqual([
      ['Ana Alves', 2018, 2019, 2],
      ['Bia Braga', 2020, 2020, 1],
      ['Ana Alves', 2021, 2021, 1],
    ]);
  });

  it('does not join over a year with nobody', () => {
    const runs = leaderRuns([leader('2018-07-09', 'Ana Alves'), leader('2020-07-09', 'Ana Alves')]);

    expect(runs.map((r) => r.years)).toEqual([1, 1]);
  });
});

describe('futureLeaders', () => {
  it('names who was behind that day and led later, in the order of the list', () => {
    const list = ['Ana Alves', 'Bia Braga', 'Cia Costa', 'Dea Dias'].map((n) => aFighter(n));
    const leaders = [
      leader('2019-07-09', 'Dea Dias'),
      leader('2020-07-09', 'Ana Alves'),
      leader('2021-07-09', 'Cia Costa'),
      leader('2022-07-09', 'Bia Braga'),
      leader('2023-07-09', 'Ana Alves'),
    ];

    expect(futureLeaders(list, leaders, '2020-07-09').map((f) => f.name)).toEqual([
      'Bia Braga',
      'Cia Costa',
    ]);
  });

  it('counts who is our No. 1 today, even if it was not on any of those days', () => {
    const list = ['Ana Alves', 'Bia Braga', 'Cia Costa'].map((n) => aFighter(n));

    expect(futureLeaders(list, [], '2020-07-09', 'cia-costa').map((f) => f.name)).toEqual([
      'Cia Costa',
    ]);
  });
});

describe('sinceThen', () => {
  const now = { slug: 'x', division: 'Lightweight', rank: 5, retired: false, lastFight: null };

  it('says how many places a fighter moved in the same division', () => {
    expect(sinceThen(7, 'Lightweight', now)).toEqual({ kind: 'ranked', rank: 5, moved: 2 });
    expect(sinceThen(3, 'Lightweight', now)).toEqual({ kind: 'ranked', rank: 5, moved: -2 });
  });

  it('names the other division instead of comparing the places', () => {
    expect(sinceThen(7, 'Featherweight', now)).toEqual({
      kind: 'elsewhere',
      rank: 5,
      division: 'Lightweight',
    });
  });

  it('says who retired, and when the others last fought', () => {
    const gone = { ...now, division: null, rank: null, lastFight: '2020-10-24' };

    expect(sinceThen(1, 'Lightweight', { ...gone, retired: true })).toEqual({ kind: 'retired' });
    expect(sinceThen(1, 'Lightweight', gone)).toEqual({ kind: 'unranked', last: '2020-10-24' });
    expect(sinceThen(1, 'Lightweight', undefined)).toEqual({ kind: 'unranked', last: null });
  });
});
