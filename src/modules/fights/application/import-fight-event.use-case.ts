import type { UseCase } from '@/application/use-case';
import { eventImportSchema } from '../domain/event-import';
import type { FightImporter } from './ports/fight.importer';

/** Stores one finished event. Throws a ZodError on bad input. */
export class ImportFightEventUseCase implements UseCase<unknown, { fights: number }> {
  constructor(private readonly importer: FightImporter) {}

  async execute(input: unknown): Promise<{ fights: number }> {
    return this.importer.importEvent(eventImportSchema.parse(input));
  }
}
