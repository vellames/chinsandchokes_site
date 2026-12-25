import type { UseCase } from '@/application/use-case';
import { type CloseFight, type CloseFilter, closestFirst, matchesClose } from '../domain/closest';
import type { Fight, FightSummary } from '../domain/fight';
import { DIVISIONS } from '../domain/rating';
import type { FightRepository } from './ports/fight.repository';

export interface ClosestFightsInput {
  readonly filter: CloseFilter;
  readonly limit: number;
}

type Closeness = Pick<CloseFight, 'split' | 'rounds' | 'sureness'>;

export interface ClosestFightsOutput {
  /** The closest of all, whatever the list. `alike` is how many fights were split in as many of as many rounds. */
  readonly hero: (Closeness & { readonly fight: Fight; readonly alike: number }) | null;
  /** Closest first. The list with every fight starts at No. 2, after the hero. */
  readonly list: readonly (Closeness & { readonly place: number; readonly fight: FightSummary })[];
  /** Decisions with every card and every round of our AI judge. */
  readonly total: number;
  /** How many of them are in the picked list. */
  readonly matching: number;
  /** The divisions and the years (newest first) with at least one fight. */
  readonly divisions: readonly string[];
  readonly years: readonly string[];
}

/** The fights that split the judges the most, in all or in one division, one year or the title fights. */
export class GetClosestFightsUseCase implements UseCase<ClosestFightsInput, ClosestFightsOutput> {
  constructor(private readonly repository: FightRepository) {}

  async execute({ filter, limit }: ClosestFightsInput): Promise<ClosestFightsOutput> {
    const all = closestFirst(await this.repository.listJudgedDecisions());
    const [first] = all;
    const matching = all.filter((fight) => matchesClose(fight, filter));
    const shown = matching
      .map((fight, i) => ({ ...fight, place: i + 1 }))
      .slice(filter.kind === 'all' ? 1 : 0)
      .slice(0, limit);
    const summaries = new Map(
      (
        await this.repository.listFightsById([
          ...(first ? [first.fightId] : []),
          ...shown.map((f) => f.fightId),
        ])
      ).map((fight) => [fight.id, fight]),
    );
    const top = first && summaries.get(first.fightId);
    const fight = top && (await this.repository.findFight(top.event.slug, top.slug));
    return {
      hero:
        first && fight
          ? {
              ...closeness(first),
              fight,
              alike: all.filter((f) => f.split === first.split && f.rounds === first.rounds).length,
            }
          : null,
      list: shown.flatMap((close) => {
        const summary = summaries.get(close.fightId);
        return summary ? [{ ...closeness(close), place: close.place, fight: summary }] : [];
      }),
      total: all.length,
      matching: matching.length,
      divisions: DIVISIONS.filter((division) => all.some((f) => f.division === division)),
      years: [...new Set(all.map((f) => f.date.slice(0, 4)))].sort().reverse(),
    };
  }
}

const closeness = ({ split, rounds, sureness }: CloseFight) => ({ split, rounds, sureness });
