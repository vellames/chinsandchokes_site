import type { UseCase } from '@/application/use-case';
import { isValidSlug } from '@/core/slug';
import type { Fight, FightSummary } from '../domain/fight';
import type { FightRepository } from './ports/fight.repository';

export interface FightInput {
  readonly eventSlug: string;
  readonly fightSlug: string;
}

export interface FightOutput {
  readonly fight: Fight;
  /** The rest of the card. */
  readonly more: readonly FightSummary[];
}

/** One fight, round by round, with the rest of its card. Null when there is no such fight. */
export class GetFightUseCase implements UseCase<FightInput, FightOutput | null> {
  constructor(private readonly repository: FightRepository) {}

  async execute({ eventSlug, fightSlug }: FightInput): Promise<FightOutput | null> {
    if (!isValidSlug(eventSlug) || !isValidSlug(fightSlug)) return null;
    const fight = await this.repository.findFight(eventSlug, fightSlug);
    if (!fight) return null;
    const card = await this.repository.listEventFights(eventSlug);
    return { fight, more: card.filter((f) => f.id !== fight.id) };
  }
}
