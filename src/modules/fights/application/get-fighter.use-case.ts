import type { UseCase } from '@/application/use-case';
import { isValidSlug } from '@/core/slug';
import type { FighterProfile } from '../domain/fighter';
import type { FightRepository } from './ports/fight.repository';

/** A fighter's page. Null when there is no such fighter. */
export class GetFighterUseCase implements UseCase<{ slug: string }, FighterProfile | null> {
  constructor(private readonly repository: FightRepository) {}

  async execute({ slug }: { slug: string }): Promise<FighterProfile | null> {
    return isValidSlug(slug) ? this.repository.findFighter(slug) : null;
  }
}
