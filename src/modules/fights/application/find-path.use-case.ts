import type { UseCase } from '@/application/use-case';
import type { FightSummary } from '../domain/fight';
import { shortestPath, winsFrom } from '../domain/path';
import type { FightRepository } from './ports/fight.repository';

/** The slugs of two fighters. */
export interface PathInput {
  readonly from: string;
  readonly to: string;
}

export interface PathOutput {
  /** The fewest wins that go from one to the other, in order; null when no chain of wins does. */
  readonly fights: readonly FightSummary[] | null;
  /** The two fought each other, whoever won. */
  readonly met: boolean;
}

/** From one fighter to another through wins: A beat B, who beat C. */
export class FindPathUseCase implements UseCase<PathInput, PathOutput> {
  constructor(private readonly repository: FightRepository) {}

  async execute({ from, to }: PathInput): Promise<PathOutput> {
    const [wins, mine] = await Promise.all([
      this.repository.listWins(),
      this.repository.listFightsOf([from]),
    ]);
    const path = shortestPath(winsFrom(wins), from, to);
    return {
      fights: path && (await this.repository.listFightsById(path.map((win) => win.fightId))),
      met: mine.some(({ fighters }) => fighters.a.slug === to || fighters.b.slug === to),
    };
  }
}
