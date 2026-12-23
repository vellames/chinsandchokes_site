import type { GroupOutput } from '../application/get-group.use-case';
import type { TeamRecordOutput } from '../application/get-team-record.use-case';
import type { RatedFighter } from '../domain/group';
import type { TeamRecord } from '../domain/team-record';
import { aFighter } from './in-memory-fight-repository';

/** A fighter of a country or a team, with the best Elo of the career. */
export function aRated(name: string, overrides: Partial<RatedFighter> = {}): RatedFighter {
  return {
    ...aFighter(name),
    team: null,
    women: false,
    peak: { elo: 1900, date: '2024-03-09', eventName: 'UFC 299' },
    ...overrides,
  };
}

/** The page of a country or a team with three fighters, none ranked and none with an Elo. */
export function aGroupView(overrides: Partial<GroupOutput> = {}): GroupOutput {
  return {
    slug: 'brazil',
    name: 'Brazil',
    size: 3,
    asOf: '2026-12-12',
    today: null,
    ever: null,
    men: { ranked: [], best: [], total: 0 },
    women: { ranked: [], best: [], total: 0 },
    ...overrides,
  };
}

/** A team with four wins and two losses in the fights we can tie to it, none of them listed. */
export function aTeamRecord(
  team: Partial<TeamRecord> = {},
  total = team.fights?.length ?? 6,
): TeamRecordOutput {
  return {
    team: {
      record: { wins: 4, losses: 2, draws: 0, noContests: 0 },
      winRate: null,
      wins: { ko_tko: 1, submission: 1, decision: 2, dq: 0 },
      losses: { ko_tko: 1, submission: 0, decision: 1, dq: 0 },
      titles: null,
      first: '2019-02-02',
      last: '2026-05-09',
      bestWins: [],
      fighters: [],
      fights: [],
      ...team,
    },
    total,
  };
}
