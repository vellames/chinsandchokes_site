import type { UseCase } from '@/application/use-case';
import type { Rankings } from '../domain/rating';
import { loadRankings } from './load-rankings';
import type { FightRepository } from './ports/fight.repository';

/** Our ranking of today, by division and pound for pound. Null before the first ratings import. */
export class GetRankingsUseCase implements UseCase<void, Rankings | null> {
  constructor(private readonly repository: FightRepository) {}

  execute(): Promise<Rankings | null> {
    return loadRankings(this.repository);
  }
}
