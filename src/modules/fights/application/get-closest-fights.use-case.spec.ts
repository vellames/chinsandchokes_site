import { describe, expect, it } from 'vitest';
import { parseCloseFilter } from '../domain/closest';
import {
  aCard,
  aFight,
  aRound,
  InMemoryFightRepository,
} from '../testing/in-memory-fight-repository';
import { GetClosestFightsUseCase } from './get-closest-fights.use-case';

const on = (date: string) => ({ ...aFight().event, date });
const THREE = aFight({
  event: on('2022-12-17'),
  scorecards: [aCard('One', 'aaa'), aCard('Two', 'bbb'), aCard('Three', 'aab')],
});
const ONE = aFight({ event: on('2020-03-07'), isTitle: true });
const NONE = aFight({
  event: on('2019-03-07'),
  weightClass: 'Flyweight',
  scorecards: [aCard('One', 'aaa'), aCard('Two', 'aaa'), aCard('Three', 'aaa')],
});
const KNOCKOUT = aFight({ method: 'ko_tko', scorecards: [], rounds: [aRound(1, null)] });

const run = (show?: string, limit = 10, fights = [NONE, ONE, KNOCKOUT, THREE]) =>
  new GetClosestFightsUseCase(new InMemoryFightRepository(fights)).execute({
    filter: parseCloseFilter(show),
    limit,
  });

describe('GetClosestFightsUseCase', () => {
  it('opens with the closest fight of all and lists the rest from No. 2', async () => {
    const { hero, list, total, matching } = await run();

    expect(hero?.fight.id).toBe(THREE.id);
    expect(hero?.fight.scorecards).toHaveLength(3);
    expect(hero).toMatchObject({ split: 3, rounds: 3, alike: 1 });
    expect(list.map((f) => [f.place, f.fight.id, f.split])).toEqual([
      [2, ONE.id, 1],
      [3, NONE.id, 0],
    ]);
    expect({ total, matching }).toEqual({ total: 3, matching: 3 });
  });

  it('counts the other fights as split as the first', async () => {
    const { hero } = await run(undefined, 10, [THREE, { ...THREE, id: 'same' }]);

    expect(hero?.alike).toBe(2);
  });

  it('keeps the closest of all on top of a shorter list, which starts at No. 1', async () => {
    const { hero, list, matching } = await run('2022');

    expect(hero?.fight.id).toBe(THREE.id);
    expect(list.map((f) => [f.place, f.fight.id])).toEqual([[1, THREE.id]]);
    expect(matching).toBe(1);
    expect((await run('titles')).list.map((f) => f.fight.id)).toEqual([ONE.id]);
  });

  it('cuts the list', async () => {
    expect((await run(undefined, 1)).list).toHaveLength(1);
  });

  it('offers only the divisions and years that have a fight', async () => {
    const { divisions, years } = await run();

    expect(divisions).toEqual(['Flyweight', 'Lightweight']);
    expect(years).toEqual(['2022', '2020', '2019']);
  });

  it('is empty before the first import', async () => {
    await expect(run(undefined, 10, [])).resolves.toMatchObject({ hero: null, list: [], total: 0 });
  });
});
