import type { FightImporter } from '../application/ports/fight.importer';
import type { EventImport } from '../domain/event-import';
import type { FightersImport } from '../domain/fighter-import';
import type { RatingsImport } from '../domain/rating-import';

/** Test double for the FightImporter port: keeps what it was given. */
export class InMemoryFightImporter implements FightImporter {
  readonly events: EventImport[] = [];
  readonly profiles: FightersImport[] = [];
  readonly ratings: RatingsImport[] = [];

  async importEvent(data: EventImport) {
    this.events.push(data);
    return { fights: data.event.fights.length };
  }

  async importFighters(data: FightersImport) {
    this.profiles.push(data);
    return { fighters: data.fighters.length, unknown: [] };
  }

  async importRatings(data: RatingsImport) {
    this.ratings.push(data);
    const changes = data.fighters.reduce((sum, fighter) => sum + fighter.history.length, 0);
    return { fighters: data.fighters.length, changes, unknown: [] };
  }
}
