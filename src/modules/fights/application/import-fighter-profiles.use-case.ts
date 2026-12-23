import type { UseCase } from '@/application/use-case';
import { fightersImportSchema } from '../domain/fighter-import';
import type { FightImporter } from './ports/fight.importer';

/** Stores fighter profiles. Throws a ZodError on bad input. */
export class ImportFighterProfilesUseCase implements UseCase<
  unknown,
  { fighters: number; unknown: number[] }
> {
  constructor(private readonly importer: FightImporter) {}

  async execute(input: unknown): Promise<{ fighters: number; unknown: number[] }> {
    return this.importer.importFighters(fightersImportSchema.parse(input));
  }
}
