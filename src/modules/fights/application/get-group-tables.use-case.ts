import type { UseCase } from '@/application/use-case';
import type { AllTimeStanding, GroupKind, Standing } from '../domain/group';
import { loadGroups } from './load-groups';
import type { FightRepository } from './ports/fight.repository';

export interface GroupTablesOutput {
  /** The day of the ranking the table of today reads. Null before the first ratings import. */
  readonly asOf: string | null;
  readonly today: readonly Standing[];
  readonly ever: readonly AllTimeStanding[];
  /** Every country or team with a page, in alphabetical order. */
  readonly all: readonly { slug: string; name: string; size: number }[];
}

/** The tables of the countries or the teams, and the address and size of each one. */
export class GetGroupTablesUseCase implements UseCase<{ kind: GroupKind }, GroupTablesOutput> {
  constructor(private readonly repository: FightRepository) {}

  async execute({ kind }: { kind: GroupKind }): Promise<GroupTablesOutput> {
    const { groups, rankings, today, ever } = await loadGroups(this.repository, kind);
    return {
      asOf: rankings?.asOf ?? null,
      today,
      ever,
      all: groups.map(({ slug, name, fighters }) => ({ slug, name, size: fighters.length })),
    };
  }
}
