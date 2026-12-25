import type { League, LeagueFighter } from '../domain/league';
import type { LeaguesImport } from '../domain/league-import';

export const aLeagueFighter = (
  name: string,
  overrides: Partial<LeagueFighter> = {},
): LeagueFighter => ({
  rank: 1,
  name,
  country: 'Poland',
  page: null,
  elo: 2099,
  margin: 307,
  wins: 15,
  losses: 0,
  draws: 0,
  lastFight: '2026-11-14',
  ...overrides,
});

export const aLeague = (shortName: string, overrides: Partial<League> = {}): League => ({
  slug: shortName.toLowerCase(),
  name: `${shortName} MMA`,
  shortName,
  asOf: '2026-12-19',
  test: { fights: 1104, favoriteWon: 733, since: 2021 },
  divisions: [{ name: 'Heavyweight', fighters: [aLeagueFighter(`${shortName} Heavy`)] }],
  ...overrides,
});

type ImportedLeague = LeaguesImport['leagues'][number];

export const aRankImport: ImportedLeague['ranks'][number] = {
  sourceId: 10,
  name: 'Ana A.',
  country: 'Brazil',
  division: "Women's Flyweight",
  rank: 1,
  elo: 2090,
  margin: 406,
  wins: 11,
  losses: 0,
  draws: 1,
  lastFight: '2026-12-13',
};

export const aLeagueImport: ImportedLeague = {
  slug: 'pfl',
  name: 'Professional Fighters League',
  shortName: 'PFL',
  test: { fights: 1104, favoriteWon: 733, since: 2021 },
  ranks: [
    { ...aRankImport, sourceId: null, name: 'Bo Berg', country: null, rank: 2, elo: 1900 },
    aRankImport,
  ],
};
