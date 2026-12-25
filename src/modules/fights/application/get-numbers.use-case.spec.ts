import { describe, expect, it } from 'vitest';
import { aFight, anElo, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { GetNumbersUseCase } from './get-numbers.use-case';

const makeSut = (...fights: ReturnType<typeof aFight>[]) =>
  new GetNumbersUseCase(new InMemoryFightRepository(fights));

const on = (date: string) => ({ ...aFight().event, date });

describe('GetNumbersUseCase', () => {
  it('says how the fights ended, year by year and in each division with enough fights', async () => {
    const lightweights = Array.from({ length: 100 }, () => aFight({ method: 'ko_tko' }));
    const old = aFight({ event: on('1999-03-05'), weightClass: 'Heavyweight' });

    const { fights, since, years, divisions } = await makeSut(old, ...lightweights).execute();

    expect({ fights, since }).toEqual({ fights: 101, since: '1999' });
    expect(years.map((y) => [y.label, y.fights, y.knockouts])).toEqual([
      ['1999', 1, 0],
      ['2026', 100, 100],
    ]);
    expect(divisions.map((d) => [d.label, d.fights])).toEqual([['Lightweight', 100]]);
  });

  it('checks our Elo only on fighters with more than three rated nights', async () => {
    const seasoned = aFight({ winner: 'a', elo: anElo([1800, 1810], [1500, 1490]) });
    const newcomer = aFight({ winner: 'a', elo: anElo([1800, 1810], [1500, 1490], {}, 3) });

    const { elo } = await makeSut(seasoned, newcomer).execute();

    expect(elo.favorites).toEqual({ same: 1, total: 1 });
    expect(elo.bands.map((b) => [b.from, b.fights])).toEqual([[70, 1]]);
    expect(elo.nights).toBe(3);
  });

  it('is empty before the first import', async () => {
    await expect(makeSut().execute()).resolves.toMatchObject({ fights: 0, since: null, years: [] });
  });
});
