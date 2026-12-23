import type { PrismaClient } from '@/generated/prisma/client';
import type { FightImporter } from '../application/ports/fight.importer';
import type { EventImport } from '../domain/event-import';
import type { FightersImport } from '../domain/fighter-import';
import type { RatingsImport } from '../domain/rating-import';
import { importEvent } from './prisma-event-importer';
import { importFighters } from './prisma-fighter-importer';
import { importRatings } from './prisma-rating-importer';

/** Adapter: FightImporter on Postgres through Prisma. Each import is one transaction. */
export class PrismaFightImporter implements FightImporter {
  constructor(private readonly prisma: PrismaClient) {}

  importEvent(data: EventImport) {
    return importEvent(this.prisma, data);
  }

  importFighters(data: FightersImport) {
    return importFighters(this.prisma, data);
  }

  importRatings(data: RatingsImport) {
    return importRatings(this.prisma, data);
  }
}
