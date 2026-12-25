import type { League } from '../../domain/league';

/** Port: reads the rankings of the promotions other than the UFC. */
export interface LeagueRepository {
  /** Every promotion, in the order of the page, each with all its divisions. */
  list(): Promise<League[]>;
}
