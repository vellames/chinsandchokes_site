import { describe, expect, it } from 'vitest';
import {
  aFight,
  aProfile,
  InMemoryFightRepository,
  UFC,
} from '../testing/in-memory-fight-repository';
import { stints } from '../domain/gym';
import { GetTeamRecordUseCase } from './get-team-record.use-case';

const event = (slug: string, date: string) => ({
  slug,
  name: slug,
  date,
  venue: null,
  city: null,
  promotion: UFC,
});

const stay = { name: 'Big Gym', from: 2015, to: null, current: true, main: true, seen: null };
// Ana Alves (a) has trained at Big Gym since 2015; the year of the move doesn't count.
const fights = ['2016-05-01', '2017-05-01', '2018-05-01'].map((date) =>
  aFight({ id: date, event: event(date, date), winner: 'a' }),
);

describe('GetTeamRecordUseCase', () => {
  const sut = new GetTeamRecordUseCase(
    new InMemoryFightRepository(fights, [
      aProfile('Ana Alves', { gyms: stints([stay]) }),
      aProfile('Bia Braga'),
    ]),
  );

  it('counts every fight of the team and lists only the latest', async () => {
    const result = await sut.execute({ name: 'Big Gym', limit: 2 });

    expect(result?.total).toBe(3);
    expect(result?.team.record.wins).toBe(3);
    expect(result?.team.fights.map((f) => f.fight.id)).toEqual(['2018-05-01', '2017-05-01']);
  });

  it('returns null when nobody is known to have trained there', async () => {
    await expect(sut.execute({ name: 'Nowhere Gym', limit: 2 })).resolves.toBeNull();
  });
});
