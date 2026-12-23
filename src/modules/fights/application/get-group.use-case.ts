import type { UseCase } from '@/application/use-case';
import {
  type AllTimeStanding,
  type GroupKind,
  rankedIn,
  rated,
  type RatedFighter,
  type Standing,
} from '../domain/group';
import { loadGroups } from './load-groups';
import type { FightRepository } from './ports/fight.repository';

export interface GroupInput {
  readonly kind: GroupKind;
  readonly slug: string;
  /** How many of the best ever to list, for men and for women. */
  readonly limit: number;
}

interface GroupList {
  readonly ranked: ReturnType<typeof rankedIn>;
  readonly best: readonly RatedFighter[];
  /** How many have ever had a number, listed or not. */
  readonly total: number;
}

export interface GroupOutput {
  readonly slug: string;
  readonly name: string;
  readonly size: number;
  readonly asOf: string | null;
  readonly today: Standing | null;
  readonly ever: AllTimeStanding | null;
  readonly men: GroupList;
  readonly women: GroupList;
}

/** One country or team: who is ranked today and its best ever. Null when it has no page. */
export class GetGroupUseCase implements UseCase<GroupInput, GroupOutput | null> {
  constructor(private readonly repository: FightRepository) {}

  async execute({ kind, slug, limit }: GroupInput): Promise<GroupOutput | null> {
    const { groups, rankings, today, ever } = await loadGroups(this.repository, kind);
    const group = groups.find((g) => g.slug === slug);
    if (!group) return null;
    const list = (women: boolean): GroupList => {
      const best = rated(group.fighters, women);
      return {
        ranked: rankedIn(group, rankings, women),
        best: best.slice(0, limit),
        total: best.length,
      };
    };
    return {
      slug,
      name: group.name,
      size: group.fighters.length,
      asOf: rankings?.asOf ?? null,
      today: today.find((s) => s.slug === slug) ?? null,
      ever: ever.find((s) => s.slug === slug) ?? null,
      men: list(false),
      women: list(true),
    };
  }
}
