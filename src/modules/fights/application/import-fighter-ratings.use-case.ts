import type { UseCase } from '@/application/use-case';
import { ratingsImportSchema } from '../domain/rating-import';
import type { FightImporter } from './ports/fight.importer';

/** Replaces every rating. Throws a ZodError on bad input. */
export class ImportFighterRatingsUseCase implements UseCase<
  unknown,
  { fighters: number; changes: number; unknown: number[] }
> {
  constructor(private readonly importer: FightImporter) {}

  async execute(input: unknown): Promise<{ fighters: number; changes: number; unknown: number[] }> {
    return this.importer.importRatings(ratingsImportSchema.parse(input));
  }
}
