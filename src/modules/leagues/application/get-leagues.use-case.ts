import type { UseCase } from '@/application/use-case';
import type { League } from '../domain/league';
import type { LeagueRepository } from './ports/league.repository';

/** The promotions with a ranking, each with the first `top` of every division. */
export class GetLeaguesUseCase implements UseCase<{ top: number }, League[]> {
  constructor(private readonly repository: LeagueRepository) {}

  async execute({ top }: { top: number }): Promise<League[]> {
    const leagues = await this.repository.list();
    return leagues.map((league) => ({
      ...league,
      divisions: league.divisions.map((d) => ({ ...d, fighters: d.fighters.slice(0, top) })),
    }));
  }
}
