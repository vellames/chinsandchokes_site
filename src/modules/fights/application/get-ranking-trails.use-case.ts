import type { UseCase } from '@/application/use-case';
import { type EloTrails, toTrails } from '../domain/rating';
import { loadRankings } from './load-rankings';
import type { FightRepository } from './ports/fight.repository';

/** How far down each list the trails go. */
const TOP = 10;
const YEARS = 3;

/** The Elo of the top of every ranking over the last three years, to draw next to each name. */
export class GetRankingTrailsUseCase implements UseCase<void, EloTrails> {
  constructor(private readonly repository: FightRepository) {}

  async execute(): Promise<EloTrails> {
    const rankings = await loadRankings(this.repository);
    if (!rankings) return {};
    const slugs = [...rankings.poundForPound, ...rankings.divisions].flatMap((table) =>
      table.fighters.slice(0, TOP).map(({ fighter }) => fighter.slug),
    );
    // Counted back from the last fight we have, not from today: the page is cached.
    const since = `${Number(rankings.asOf.slice(0, 4)) - YEARS}${rankings.asOf.slice(4)}`;
    return toTrails(await this.repository.listEloSteps([...new Set(slugs)], since));
  }
}
