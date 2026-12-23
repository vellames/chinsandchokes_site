import { describe, expect, it } from 'vitest';
import { aFight, anElo, UFC } from '../testing/in-memory-fight-repository';
import type { Gym } from './gym';
import { teamRecord, trainedAt } from './team-record';

const gym = (name: string, from: number, to: number | null): Gym => ({
  name,
  from,
  to,
  current: to === null,
  main: false,
  seen: null,
});
const event = (date: string) => ({
  slug: date,
  name: date,
  date,
  venue: null,
  city: null,
  promotion: UFC,
});
// Ana Alves (a) against Bia Braga (b).
const fight = (date: string, winner: 'a' | 'b' | null, over = {}) =>
  aFight({ id: date, event: event(date), winner, ...over });

describe('teamRecord', () => {
  const gyms = new Map([['ana-alves', [gym('Big Gym', 2015, 2020)]]]);

  it('counts only the fights from the years at the gym', () => {
    const fights = [
      fight('2014-05-01', 'a'),
      fight('2015-05-01', 'a'), // The year of the move: before or after?
      fight('2016-05-01', 'a', { isTitle: true, elo: anElo([1900, 1950], [2100, 2050]) }),
      fight('2017-05-01', 'b', { method: 'submission' }),
      fight('2018-05-01', null, { method: 'no_contest' }),
      fight('2021-05-01', 'a'),
    ];
    const team = teamRecord('Big Gym', gyms, fights);
    expect(team?.record).toEqual({ wins: 1, losses: 1, draws: 0, noContests: 1 });
    expect(team?.fights.map((f) => f.fight.id)).toEqual(['2018-05-01', '2017-05-01', '2016-05-01']);
    expect(team?.titles?.wins).toBe(1);
    expect(team?.losses.submission).toBe(1);
    expect(team?.bestWins.map((w) => w.opponentElo)).toEqual([2100]);
    expect(team?.winRate).toBeNull();
  });

  it('gives the share of wins from ten fights on, without the no contests', () => {
    const fights = Array.from({ length: 11 }, (_, i) =>
      fight(
        `2016-01-${i + 10}`,
        i < 6 ? 'a' : i < 10 ? 'b' : null,
        i === 10 ? { method: 'no_contest' } : {},
      ),
    );
    expect(teamRecord('Big Gym', gyms, fights)?.winRate).toBeCloseTo(0.6);
  });

  it('leaves out teammates who fought each other, and teams with no known fight', () => {
    const both = new Map([...gyms, ['bia-braga', [gym('Big Gym', 2015, 2020)]] as const]);
    expect(teamRecord('Big Gym', both, [fight('2016-05-01', 'a')])).toBeNull();
    expect(teamRecord('Other Gym', gyms, [fight('2016-05-01', 'a')])).toBeNull();
  });
});

it('finds everyone who trained there under any spelling', () => {
  const people = [
    { slug: 'x', gyms: [gym('AKA', 2010, 2012)] },
    { slug: 'y', gyms: [gym('Elsewhere', 2010, null)] },
  ];
  expect(trainedAt('American Kickboxing Academy', people).map((p) => p.slug)).toEqual(['x']);
});
