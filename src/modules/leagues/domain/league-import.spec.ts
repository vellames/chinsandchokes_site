import { describe, expect, it } from 'vitest';
import { aLeagueImport, aRankImport } from '../testing/league-fixtures';
import { leaguesImportSchema } from './league-import';

const parse = (...leagues: unknown[]) =>
  leaguesImportSchema.safeParse({ asOf: '2026-12-19', leagues }).success;

describe('leaguesImportSchema', () => {
  it('takes the rankings of a promotion', () => {
    expect(parse(aLeagueImport)).toBe(true);
  });

  it.each([
    ['two fighters in the same place', { ranks: [aRankImport, { ...aRankImport, name: 'Other' }] }],
    ['nobody', { ranks: [] }],
    ['a slug that is no address', { slug: 'P F L' }],
    ['more right than fights', { test: { fights: 10, favoriteWon: 11, since: 2021 } }],
    ['no margin', { ranks: [{ ...aRankImport, margin: 0 }] }],
  ])('refuses %s', (_, wrong) => {
    expect(parse({ ...aLeagueImport, ...wrong })).toBe(false);
  });

  it('refuses the same promotion twice', () => {
    expect(parse(aLeagueImport, aLeagueImport)).toBe(false);
  });
});
