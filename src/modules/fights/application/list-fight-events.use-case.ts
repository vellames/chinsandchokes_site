import type { UseCase } from '@/application/use-case';
import type { EventSummary } from '../domain/fight';
import type { FightRepository } from './ports/fight.repository';

/** Every event with at least one fight, newest first. */
export class ListFightEventsUseCase implements UseCase<void, EventSummary[]> {
  constructor(private readonly repository: FightRepository) {}

  execute(): Promise<EventSummary[]> {
    return this.repository.listEvents();
  }
}
