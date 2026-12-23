import type { UseCase } from '@/application/use-case';
import type { FightRepository } from './ports/fight.repository';

export interface FightIndexEntry {
  readonly eventSlug: string;
  readonly slug: string;
  readonly updatedAt: Date;
}

/** Address and last update of every fight, for the sitemap. */
export class GetFightIndexUseCase implements UseCase<void, FightIndexEntry[]> {
  constructor(private readonly repository: FightRepository) {}

  execute(): Promise<FightIndexEntry[]> {
    return this.repository.listFightIndex();
  }
}
