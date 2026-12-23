import type { UseCase } from '@/application/use-case';
import { type DivisionEras, toEras } from '../domain/era';
import type { FightRepository } from './ports/fight.repository';

/** Who led each division at the end of each year, next to who had won its last title fight. */
export class GetErasUseCase implements UseCase<void, DivisionEras[]> {
  constructor(private readonly repository: FightRepository) {}

  async execute(): Promise<DivisionEras[]> {
    const [leaders, titleWins] = await Promise.all([
      this.repository.listYearStandings(),
      this.repository.listTitleWins(),
    ]);
    return toEras(leaders, titleWins);
  }
}
