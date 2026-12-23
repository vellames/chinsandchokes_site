import "server-only";
import { cacheLife, cacheTag, revalidateTag } from "next/cache";
import { db } from "@/core/db";
import type { FightFilter } from "./application/fight-repository";
import { createFightService, type FightService } from "./application/fight-service";
import { eventImportSchema } from "./domain/event-import";
import { fightersImportSchema } from "./domain/fighter-import";
import { mentioned } from "./domain/mentions";
import { ratingsImportSchema } from "./domain/rating-import";
import { importEvent } from "./infra/prisma-event-importer";
import { importFighters } from "./infra/prisma-fighter-importer";
import { importRatings } from "./infra/prisma-rating-importer";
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

export async function getFightsHome() {
  "use cache";
  cached();
  return fights().getHome();
}

export async function getFightIndex() {
  "use cache";
  cached();
  return fights().getFightIndex();
}

export async function getFighter(slug: string) {
  "use cache";
  cached();
  return fights().getFighter(slug);
}

export async function getRankings() {
  "use cache";
  cached();
  return fights().getRankings();
}

export async function getRecords() {
  "use cache";
  cached();
  return fights().getRecords();
}

export async function getFighterIndex() {
  "use cache";
  cached();
  return fights().getFighterIndex();
}

/** Fighters named in a story, at most `limit`, with their place in our ranking when they have one. */
export async function getFightersNamed(text: string, limit: number) {
  const [index, rankings] = await Promise.all([getFighterIndex(), getRankings()]);
  const ranked = new Map(rankings?.divisions.flatMap((table) => table.fighters.map((f) => [f.fighter.slug, f] as const)));
  return mentioned(text, index)
    .slice(0, limit)
    .map(({ slug, name, shortName, country }) => ({ slug, name, shortName, country, ranked: ranked.get(slug) ?? null }));
}

/** Free-text searches are not cached: the possible values are endless and the query is cheap. */
export function searchFights(name: string | null, filter: FightFilter, page: number) {
  return fights().search(name, filter, page);
}

export function searchFighters(name: string | null, letter: string | null, page: number) {
  return fights().searchFighters(name, letter, page);
}

export function findFighterByName(name: string) {
  return fights().findByName(name);
}

/** Stores one finished event and refreshes the public pages. Throws a ZodError on bad input. */
export async function importFightEvent(input: unknown) {
  const result = await importEvent(db(), eventImportSchema.parse(input));
  revalidateTag(FIGHTS_CACHE_TAG, { expire: 0 });
  return result;
}

/** Stores fighter profiles and refreshes the public pages. Throws a ZodError on bad input. */
export async function importFighterProfiles(input: unknown) {
  const result = await importFighters(db(), fightersImportSchema.parse(input));
  revalidateTag(FIGHTS_CACHE_TAG, { expire: 0 });
  return result;
}

/** Replaces every rating and refreshes the public pages. Throws a ZodError on bad input. */
export async function importFighterRatings(input: unknown) {
  const result = await importRatings(db(), ratingsImportSchema.parse(input));
  revalidateTag(FIGHTS_CACHE_TAG, { expire: 0 });
  return result;
}

export type { FightFilter } from "./application/fight-repository";
export { FIGHT_FILTERS } from "./application/fight-repository";
export { MAX_NAME_LENGTH, parseFilter, parseLetter, parseName, yearsOf } from "./application/fight-service";
export type { FightsHome, FightsHub } from "./application/fight-service";
export type * from "./domain/fight";
export type * from "./domain/fighter";
export type { EloPeak, FightElo, FighterRating, OfficialRank, RankedFighter, Rankings, RankingTable, RatingChange } from "./domain/rating";
export type { CareerEntry } from "./domain/career";
export * as career from "./domain/career";
export { type EloReason, eloReason } from "./domain/elo-reason";
export * as headlines from "./domain/headlines";
export * as matchups from "./domain/matchup";
export type { Matchup, SharedOpponent } from "./domain/matchup";
export * as rating from "./domain/rating";
export * as scoring from "./domain/scoring";
export * as story from "./domain/story";
