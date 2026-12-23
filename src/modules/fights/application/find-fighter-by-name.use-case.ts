import type { UseCase } from '@/application/use-case';
import type { FighterSummary } from '../domain/fighter';
import type { FightRepository } from './ports/fight.repository';
import { FIGHTER_PAGE_SIZE } from './search-fighters.use-case';

export interface FighterByNameOutput {
  /** The one fighter the name means, or null when it could be several or nobody. */
  readonly fighter: FighterSummary | null;
  readonly choices: readonly FighterSummary[];
}

/** Finds who a typed name (or slug) means. */
export class FindFighterByNameUseCase implements UseCase<{ name: string }, FighterByNameOutput> {
  constructor(private readonly repository: FightRepository) {}

  async execute({ name }: { name: string }): Promise<FighterByNameOutput> {
    const { items } = await this.repository.searchFighters({
      name,
      letter: null,
      limit: FIGHTER_PAGE_SIZE,
      offset: 0,
    });
    // Two fighters can share a name, never a slug.
    const same =
      [
        items.filter((f) => f.slug === name),
        items.filter((f) => f.name.toLowerCase() === name.toLowerCase()),
        items,
      ].find((list) => list.length > 0) ?? [];
    return { fighter: same.length === 1 ? (same[0] ?? null) : null, choices: items };
  }
}
