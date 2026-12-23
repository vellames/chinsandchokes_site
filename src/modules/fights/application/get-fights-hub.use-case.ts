import type { UseCase } from '@/application/use-case';
import type { Agreement, EventSummary, FightSummary } from '../domain/fight';
import type { FightRepository } from './ports/fight.repository';

const DISAGREEMENTS = 3;

export interface FightsHubOutput {
  readonly events: readonly EventSummary[];
  readonly latest: {
    readonly event: EventSummary;
    readonly fights: readonly FightSummary[];
  } | null;
  readonly disagreements: readonly FightSummary[];
  readonly agreement: Agreement;
}

/** The front page of the fights section: every event, the newest card and how often the AI judge agreed. */
export class GetFightsHubUseCase implements UseCase<void, FightsHubOutput> {
  constructor(private readonly repository: FightRepository) {}

  async execute(): Promise<FightsHubOutput> {
    const [events, disagreements, agreement] = await Promise.all([
      this.repository.listEvents(),
      this.repository.search({ name: null, filter: 'disagreed', limit: DISAGREEMENTS, offset: 0 }),
      this.repository.agreement(),
    ]);
    const event = events[0];
    const latest = event
      ? { event, fights: await this.repository.listEventFights(event.slug) }
      : null;
    return { events, latest, disagreements: disagreements.items, agreement };
  }
}
