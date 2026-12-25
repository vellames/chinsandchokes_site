import type { UseCase } from '@/application/use-case';
import { leaguesImportSchema } from '../domain/league-import';
import type { LeagueImporter } from './ports/league.importer';

type Stored = Awaited<ReturnType<LeagueImporter['replaceAll']>>;

/** Replaces the rankings of every promotion. Throws a ZodError on bad input. */
export class ImportLeaguesUseCase implements UseCase<unknown, Stored> {
  constructor(private readonly importer: LeagueImporter) {}

  async execute(input: unknown): Promise<Stored> {
    return this.importer.replaceAll(leaguesImportSchema.parse(input));
  }
}
