import { describe, expect, it } from 'vitest';
import { toRankings } from '../domain/rating';
import { anEraDivision } from '../testing/era-fixtures';
import { aFight, aFighter, aRanked } from '../testing/in-memory-fight-repository';
import { GetSignpostsUseCase, type SignpostsInput } from './get-signposts.use-case';

const signpostsOf = (lists: Partial<SignpostsInput> = {}) =>
  new GetSignpostsUseCase().execute({
    rankings: null,
    records: { peaks: [], upsets: [] },
    eras: [],
    ...lists,
  });

const aPeak = (name: string) => ({
  fighter: aFighter(name),
  elo: 2100,
  date: '2026-05-09',
  eventName: 'UFC 1',
});

describe('GetSignpostsUseCase', () => {
  it('has nothing to point at before the first import', async () => {
    expect(await signpostsOf()).toEqual({
      divisions: [],
      eras: [],
      upsets: [],
      peaks: [],
      highest: null,
    });
  });

  it('names each division with its size, without the fighters in it', async () => {
    const rankings = toRankings(
      [aRanked('Ana Alves'), aRanked('Bia Braga', { divisionRank: 2 })],
      '2026-12-12',
    );

    const { divisions } = await signpostsOf({ rankings });

    expect(divisions).toEqual([{ slug: 'lightweight', name: 'Lightweight', size: 2 }]);
  });

  it('keeps only what finds a division with eras, an upset and a peak, in their order', async () => {
    const [first, second] = [aFight(), aFight()];

    const signposts = await signpostsOf({
      eras: [anEraDivision()],
      records: {
        peaks: [aPeak('Ana Alves'), aPeak('Bia Braga')],
        upsets: [first, second],
      },
    });

    expect(signposts).toMatchObject({
      eras: ['lightweight'],
      upsets: [first.id, second.id],
      peaks: ['ana-alves', 'bia-braga'],
      highest: aFighter('Ana Alves'),
    });
  });
});
