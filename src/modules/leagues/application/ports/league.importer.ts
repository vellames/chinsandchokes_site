import type { LeaguesImport } from '../../domain/league-import';

/** Port: where the rankings worked out in referee_model are stored. */
export interface LeagueImporter {
  /** Replaces every promotion and ranking, all or nothing. `linked` is how many have a page here. */
  replaceAll(data: LeaguesImport): Promise<{ leagues: number; fighters: number; linked: number }>;
}
