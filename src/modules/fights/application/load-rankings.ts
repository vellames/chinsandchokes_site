import { type Rankings, toRankings } from '../domain/rating';
import type { FightRepository } from './ports/fight.repository';

/** Our ranking of today, or null before the first ratings import. Shared by the use cases that need it. */
export async function loadRankings(repository: FightRepository): Promise<Rankings | null> {
  const ranked = await repository.listRanked();
  return ranked && toRankings(ranked.fighters, ranked.asOf);
}
