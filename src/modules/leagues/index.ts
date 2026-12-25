import 'server-only';
import { cacheLife, cacheTag, revalidateTag } from 'next/cache';
import { db } from '@/infra/database/db';
import { GetLeaguesUseCase } from './application/get-leagues.use-case';
import { ImportLeaguesUseCase } from './application/import-leagues.use-case';
import { PrismaLeagueImporter } from './infra/prisma-league-importer';
import { PrismaLeagueRepository } from './infra/prisma-league-repository';

/**
 * Composition root of the leagues module + the cache boundary: the rankings of the promotions other than the UFC.
 * They change only when scripts/import-leagues.mjs runs.
 */
export const LEAGUES_CACHE_TAG = 'leagues';

/** How many fighters of a division the pages show. */
const TOP = 10;

function wire() {
  return {
    getLeagues: new GetLeaguesUseCase(new PrismaLeagueRepository(db())),
    importLeagues: new ImportLeaguesUseCase(new PrismaLeagueImporter(db())),
  };
}

let container: ReturnType<typeof wire> | undefined;
function leagues() {
  container ??= wire();
  return container;
}

/** Every promotion with its rankings; empty before the first import. */
export async function getLeagues() {
  'use cache: remote';
  cacheLife('days');
  cacheTag(LEAGUES_CACHE_TAG);
  return leagues().getLeagues.execute({ top: TOP });
}

/** Replaces every ranking and refreshes the public pages. Throws a ZodError on bad input. */
export async function importLeagues(input: unknown) {
  const result = await leagues().importLeagues.execute(input);
  revalidateTag(LEAGUES_CACHE_TAG, { expire: 0 });
  return result;
}

export type { League, LeagueDivision, LeagueFighter, LeagueRef } from './domain/league';
export * as league from './domain/league';
