import type { UseCase } from '@/application/use-case';
import { field, type JudgeTally, tally } from '../domain/judge';
import type { FightRepository } from './ports/fight.repository';

/** A judge with a handful of fights can be at 70% or 95% by luck, so the table starts here. */
const ENOUGH_FIGHTS = 50;

export interface JudgesOutput {
  /** The judges with enough fights, busiest first. */
  readonly judges: readonly JudgeTally[];
  /** Every judge together, the ones left out of the table too. */
  readonly field: ReturnType<typeof field>;
  /** How many judges, fights and rounds the cards we have cover. */
  readonly total: number;
  readonly fights: number;
  readonly rounds: number;
  readonly enough: number;
}

/** How often each official judge scored a round like the other judges and like our AI judge. */
export class GetJudgesUseCase implements UseCase<void, JudgesOutput> {
  constructor(private readonly repository: FightRepository) {}

  async execute(): Promise<JudgesOutput> {
    const rounds = await this.repository.listJudgedRounds();
    const tallies = tally(rounds);
    return {
      judges: tallies.filter((t) => t.fights >= ENOUGH_FIGHTS),
      field: field(tallies),
      total: tallies.length,
      fights: new Set(rounds.map((r) => r.fightId)).size,
      rounds: rounds.length,
      enough: ENOUGH_FIGHTS,
    };
  }
}
