import { describe, expect, it } from 'vitest';
import {
  allTime,
  countriesOf,
  groupSlug,
  groupsOf,
  linkTeams,
  type RosterFighter,
  rankedIn,
  standings,
} from './group';
import { type RankedFighter, toRankings } from './rating';
import { teamsOf } from './team';

const fighter = (
  slug: string,
  country: string | null,
  team: string | null = null,
  elo: number | null = 2000,
  women = false,
): RosterFighter => ({
  slug,
  name: slug,
  shortName: slug,
  photo: null,
  country,
  team,
  women,
  peak: elo === null ? null : { elo, date: '2026-01-01', eventName: 'UFC 1' },
});

const ranked = (
  slug: string,
  divisionRank: number,
  division = 'Lightweight',
  elo = 2000,
): RankedFighter => ({
  fighter: { slug, name: slug, shortName: slug, country: null, photo: null },
  elo,
  division,
  divisionRank,
  poundForPoundRank: 1,
  lastFight: null,
  official: [],
});

describe('teamsOf', () => {
  it('joins the spellings of one gym', () => {
    const names = [
      'Nova Uniao',
      'Nova União',
      'TIGER MUAY THAI',
      'Tiger Muay Thai',
      'FactoryX Muay Thai',
      'Team Quest -Portland',
      'AKA (American Kickboxing Academy)',
    ];
    expect(names.map((n) => teamsOf(n)[0]?.name)).toEqual([
      'Nova União',
      'Nova União',
      'Tiger Muay Thai',
      'Tiger Muay Thai',
      'Factory X Muay Thai',
      'Team Quest Portland',
      'American Kickboxing Academy',
    ]);
  });

  it('splits two gyms and counts one gym named twice once', () => {
    expect(teamsOf('City Kickboxing / Leegar NZ').map((t) => t.name)).toEqual([
      'City Kickboxing',
      'Leegar NZ',
    ]);
    expect(teamsOf('Sanford MMA / Kill Cliff FC').map((t) => t.name)).toEqual(['Kill Cliff FC']);
    expect(
      teamsOf('Kill Cliff FC (formerly Sanford MMA / Hard Knocks 365 / Combat Club)').map(
        (t) => t.name,
      ),
    ).toEqual(['Kill Cliff FC']);
    expect(teamsOf('Fifty/50 Martial Arts Academy')).toHaveLength(1);
  });

  it('knows a fighter without a gym', () => {
    expect([null, '', 'Freelance', 'Independent MMA'].flatMap(teamsOf)).toEqual([]);
  });
});

describe('countriesOf', () => {
  it('puts the nations of the UK together and counts two countries', () => {
    expect(countriesOf('England')).toEqual(['United Kingdom']);
    expect(countriesOf('Japan / South Korea')).toEqual(['Japan', 'South Korea']);
    expect(countriesOf(null)).toEqual([]);
  });
});

describe('groups', () => {
  const roster = [
    fighter('a', 'Brazil', 'Big Gym', 2500),
    fighter('b', 'Brazil', 'BIG GYM', 2100),
    fighter('c', 'Wales', 'Big Gym', 2300),
    fighter('d', 'England', 'Small', null),
    fighter('w', 'Brazil', null, 2200, true),
  ];
  const rankings = toRankings(
    [
      ranked('a', 1, 'Lightweight', 2500),
      ranked('b', 16),
      ranked('c', 3),
      ranked('d', 13, 'Flyweight'),
      ranked('w', 2, "Women's Flyweight"),
    ],
    '2026-12-12',
  );

  it('makes web addresses from names', () => {
    expect([
      groupSlug('Nova União'),
      groupSlug("Lion's Den"),
      groupSlug('U.S. Virgin Islands'),
    ]).toEqual(['nova-uniao', 'lions-den', 'us-virgin-islands']);
  });

  it('gives 15 points to a No. 1 and none after No. 15', () => {
    const table = standings(groupsOf('country', roster, rankings), rankings);
    expect(table.map((s) => [s.name, s.place, s.points, s.top.map((f) => f.fighter.slug)])).toEqual(
      [
        ['Brazil', 1, 29, ['a', 'w']],
        ['United Kingdom', 2, 16, ['c', 'd']],
      ],
    );
  });

  it('shares the place in a tie', () => {
    const tied = toRankings([ranked('a', 1), ranked('c', 1, 'Flyweight')], '2026-12-12');
    expect(standings(groupsOf('country', roster, tied), tied).map((s) => s.place)).toEqual([1, 1]);
  });

  it('has a page for teams of three or more, and a minimum for the table', () => {
    const teams = groupsOf('team', roster, rankings);
    expect(teams.map((t) => [t.slug, t.fighters.length])).toEqual([['big-gym', 3]]);
    expect(standings(teams, rankings, 3)).toEqual([]);
  });

  it('counts the best ever, skipping who has no number', () => {
    expect(
      allTime(groupsOf('country', roster, null), roster).map((s) => [s.name, s.best.length]),
    ).toEqual([
      ['Brazil', 3],
      ['United Kingdom', 1],
    ]);
  });

  it('lists men and women apart, by Elo', () => {
    const [brazil] = groupsOf('country', roster, rankings);
    expect(brazil && rankedIn(brazil, rankings, false).map((f) => f.fighter.slug)).toEqual([
      'a',
      'b',
    ]);
    expect(brazil && rankedIn(brazil, rankings, true).map((f) => f.fighter.slug)).toEqual(['w']);
  });
});

describe('linkTeams', () => {
  it('gives the address only to the teams that have a page', () => {
    const pages = new Set(['nova-uniao']);

    expect(linkTeams([{ name: 'Nova União' }, { name: 'Small Gym' }], pages)).toEqual([
      { name: 'Nova União', slug: 'nova-uniao' },
      { name: 'Small Gym', slug: null },
    ]);
  });
});
