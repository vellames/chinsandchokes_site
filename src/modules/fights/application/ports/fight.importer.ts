import type { EventImport } from '../../domain/event-import';
import type { FightersImport } from '../../domain/fighter-import';
import type { RatingsImport } from '../../domain/rating-import';

/** Port: where the fights, profiles and ratings read from the data provider are stored. */
export interface FightImporter {
  /** Creates or updates one event with its fights, all or nothing. */
  importEvent(data: EventImport): Promise<{ fights: number }>;
  /** Stores profiles; `unknown` lists the source ids we have no fighter for. */
  importFighters(data: FightersImport): Promise<{ fighters: number; unknown: number[] }>;
  /** Replaces every rating; `unknown` lists the source ids we have no fighter or fight for. */
  importRatings(
    data: RatingsImport,
  ): Promise<{ fighters: number; changes: number; unknown: number[] }>;
}
