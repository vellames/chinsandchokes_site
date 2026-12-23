import {
  allTime,
  type AllTimeStanding,
  type Group,
  type GroupKind,
  groupsOf,
  type Standing,
  standings,
  TEAM_IN_TABLE,
} from '../domain/group';
import type { Rankings } from '../domain/rating';
import { loadRankings } from './load-rankings';
import type { FightRepository } from './ports/fight.repository';

export interface Groups {
  readonly groups: readonly Group[];
  readonly rankings: Rankings | null;
  readonly today: readonly Standing[];
  readonly ever: readonly AllTimeStanding[];
}

/** Everyone by country or team, with the table of today and the all-time one. */
export async function loadGroups(repository: FightRepository, kind: GroupKind): Promise<Groups> {
  const [roster, rankings] = await Promise.all([repository.listRoster(), loadRankings(repository)]);
  const groups = groupsOf(kind, roster, rankings);
  return {
    groups,
    rankings,
    today: standings(groups, rankings, kind === 'team' ? TEAM_IN_TABLE : 1),
    ever: allTime(groups, roster),
  };
}
