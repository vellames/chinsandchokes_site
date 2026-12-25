import type { LeagueImporter } from '../application/ports/league.importer';
import type { LeagueRepository } from '../application/ports/league.repository';
import type { League } from '../domain/league';
import type { LeaguesImport } from '../domain/league-import';

/** Test double for the LeagueRepository port. */
export class InMemoryLeagueRepository implements LeagueRepository {
  constructor(private readonly leagues: League[]) {}

  async list() {
    return this.leagues;
  }
}

/** Test double for the LeagueImporter port: keeps what it was given. */
export class InMemoryLeagueImporter implements LeagueImporter {
  readonly stored: LeaguesImport[] = [];

  async replaceAll(data: LeaguesImport) {
    this.stored.push(data);
    const fighters = data.leagues.reduce((sum, league) => sum + league.ranks.length, 0);
    return { leagues: data.leagues.length, fighters, linked: 0 };
  }
}
