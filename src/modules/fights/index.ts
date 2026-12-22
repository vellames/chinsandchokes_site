import "server-only";
import { cacheLife, cacheTag, revalidateTag } from "next/cache";
import { db } from "@/core/db";
import type { FightFilter } from "./application/fight-repository";
import { createFightService, type FightService } from "./application/fight-service";
import { eventImportSchema } from "./domain/event-import";
import { importEvent } from "./infra/prisma-event-importer";
import { PrismaFightRepository } from "./infra/prisma-fight-repository";

/**
 * Composition root of the fights module + the cache boundary.
 *
 * Finished fights change only when scripts/import-fights.mjs runs, so reads are cached for hours
 * with the `fights` tag; POST /api/revalidate refreshes them right after an import. Nothing here
 * calls the data provider or the round judge: both were read once, at import.
 */
export const FIGHTS_CACHE_TAG = "fights";

let instance: FightService | undefined;
function fights(): FightService {
  instance ??= createFightService({ repository: new PrismaFightRepository(db()) });
  return instance;
}

function cached() {
  cacheLife("hours");
  cacheTag(FIGHTS_CACHE_TAG);
}

export async function getFightsHub() {
  "use cache";
  cached();
  return fights().getHub();
}

export async function getFightEvents() {
  "use cache";
  cached();
  return fights().getEvents();
}

export async function getFightEvent(slug: string) {
  "use cache";
  cached();
  return fights().getEvent(slug);
}

export async function getFight(eventSlug: string, fightSlug: string) {
  "use cache";
  cached();
  return fights().getFight(eventSlug, fightSlug);
}

export async function getFightsTeaser() {
  "use cache";
  cached();
  return fights().getTeaser();
}

/**
 * For the sitemap. Cached for a minute, like the articles: on Vercel the sitemap keeps the old list after
 * an import until this entry expires.
 */
export async function getFightIndex() {
  "use cache";
  cacheLife("minutes");
  cacheTag(FIGHTS_CACHE_TAG);
  return fights().getFightIndex();
}

/** Free-text searches are not cached: the possible values are endless and the query is cheap. */
export function searchFights(name: string | null, filter: FightFilter, page: number) {
  return fights().search(name, filter, page);
}

/** Stores one finished event and refreshes the public pages. Throws a ZodError on bad input. */
export async function importFightEvent(input: unknown) {
  const result = await importEvent(db(), eventImportSchema.parse(input));
  revalidateTag(FIGHTS_CACHE_TAG, { expire: 0 });
  return result;
}

export type { FightFilter } from "./application/fight-repository";
export { FIGHT_FILTERS } from "./application/fight-repository";
export { MAX_NAME_LENGTH, parseFilter, parseName } from "./application/fight-service";
export type { FightsHub, FightsTeaser } from "./application/fight-service";
export type * from "./domain/fight";
export * as scoring from "./domain/scoring";
export * as story from "./domain/story";
