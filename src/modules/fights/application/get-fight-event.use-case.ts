import type { UseCase } from '@/application/use-case';
import { isValidSlug } from '@/core/slug';
import type { EventSummary, FightSummary } from '../domain/fight';
import type { FightRepository } from './ports/fight.repository';

export interface FightEventOutput {
  readonly event: EventSummary;
  readonly fights: readonly FightSummary[];
}

/** One event with its card. Null when there is no such event. */
export class GetFightEventUseCase implements UseCase<{ slug: string }, FightEventOutput | null> {
  constructor(private readonly repository: FightRepository) {}

  async execute({ slug }: { slug: string }): Promise<FightEventOutput | null> {
    if (!isValidSlug(slug)) return null;
    const event = await this.repository.findEvent(slug);
    return event ? { event, fights: await this.repository.listEventFights(slug) } : null;
  }
}
