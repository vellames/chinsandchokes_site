import type { UseCase } from '@/application/use-case';
import { type TitleStretch, titleStretches } from '../domain/era';
import type { FightRepository } from './ports/fight.repository';

/** When a fighter was the last to win a title fight of each division, for the chart of the career. */
export class GetTitleStretchesUseCase implements UseCase<{ slug: string }, TitleStretch[]> {
  constructor(private readonly repository: Pick<FightRepository, 'listTitleWins'>) {}

  async execute({ slug }: { slug: string }): Promise<TitleStretch[]> {
    return titleStretches(await this.repository.listTitleWins(), slug);
  }
}
