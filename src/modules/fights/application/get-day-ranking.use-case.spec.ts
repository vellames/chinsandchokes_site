import { describe, expect, it } from 'vitest';
import {
  aFight,
  aFighter,
  aProfile,
  InMemoryFightRepository,
} from '../testing/in-memory-fight-repository';
import { aRating } from '../testing/fighter-fixtures';
import { GetDayRankingUseCase } from './get-day-ranking.use-case';

const on = (date: string) => aFight({ event: { ...aFight().event, slug: date, date } });
const standing = (day: string, place: number, name: string, elo = 2000) => ({
  day,
  place,
  elo,
  division: 'Lightweight',
  fighter: aFighter(name),
});
const DAY = '2020-07-09';
const STANDINGS = [
  standing('2019-07-09', 1, 'Ana Alves'),
  standing(DAY, 1, 'Ana Alves', 2100),
  standing(DAY, 2, 'Bia Braga', 2050),
  standing('2021-07-09', 1, 'Bia Braga'),
];
const repository = new InMemoryFightRepository(
  [on('2018-01-20'), on('2021-12-12')],
  [aProfile('Bia Braga', { rating: aRating({ division: 'Lightweight', divisionRank: 1 }) })],
  [],
  [],
  STANDINGS,
);
const run = (day: string | null = DAY, division: string | null = 'lightweight', limit = 15) =>
  new GetDayRankingUseCase(repository).execute({ day, division, limit });

describe('GetDayRankingUseCase', () => {
  it('lists the division as it was that day, and where each one is now', async () => {
    const view = await run();

    expect(view).toMatchObject({ day: DAY, division: 'Lightweight', ranked: 2, moved: false });
    expect(view?.list.map((f) => [f.place, f.fighter.name, f.elo, f.now.kind])).toEqual([
      [1, 'Ana Alves', 2100, 'unranked'],
      [2, 'Bia Braga', 2050, 'ranked'],
    ]);
  });

  it('says how far ahead the No. 1 was and who led later', async () => {
    const view = await run();

    expect(view?.lead).toBe(50);
    expect(view?.future.map((f) => f.name)).toEqual(['Bia Braga']);
  });

  it('gives our No. 1 on the same day of every year', async () => {
    const view = await run();

    expect(view?.runs.map((r) => [r.fighter.name, r.from, r.to])).toEqual([
      ['Ana Alves', 2019, 2020],
      ['Bia Braga', 2021, 2021],
    ]);
  });

  it('links to a month before and after, inside the days we have', async () => {
    expect(await run()).toMatchObject({ before: '2020-06-09', after: '2020-08-09' });
    expect(await run('2018-02-01')).toMatchObject({ before: null, after: '2018-03-01' });
    expect(await run('2021-12-01')).toMatchObject({ before: '2021-11-01', after: null });
  });

  it('goes to the closest day we have when the one asked is outside', async () => {
    expect(await run('1980-05-05')).toMatchObject({ day: '2018-01-20', moved: true });
    expect(await run('2050-05-05')).toMatchObject({ day: '2021-12-12', moved: true });
  });

  it('opens on a day and a division of its own', async () => {
    expect(await run(null, 'nonsense')).toMatchObject({
      day: DAY,
      division: 'Lightweight',
      moved: false,
    });
    expect(await run(DAY, 'womens-flyweight')).toMatchObject({
      division: "Women's Flyweight",
      list: [],
      lead: null,
    });
  });

  it('cuts the list and still counts everyone', async () => {
    const view = await run(DAY, 'lightweight', 1);

    expect(view?.list).toHaveLength(1);
    expect(view?.ranked).toBe(2);
  });

  it('is null before the first import', async () => {
    const empty = new GetDayRankingUseCase(new InMemoryFightRepository());

    await expect(empty.execute({ day: DAY, division: null, limit: 5 })).resolves.toBeNull();
  });
});
