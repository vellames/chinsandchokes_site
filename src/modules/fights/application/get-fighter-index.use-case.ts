import type { UseCase } from '@/application/use-case';
import type { FighterRef } from '../domain/fight';
import type { FightRepository } from './ports/fight.repository';

export type FighterIndexEntry = FighterRef & { readonly updatedAt: Date };

/** Every fighter with the last update, for the sitemap, the stories and the image credits. */
export class GetFighterIndexUseCase implements UseCase<void, FighterIndexEntry[]> {
  constructor(private readonly repository: FightRepository) {}

  execute(): Promise<FighterIndexEntry[]> {
    return this.repository.listFighterIndex();
  }
}
