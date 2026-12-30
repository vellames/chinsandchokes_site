import 'server-only';
import { cacheLife, cacheTag, revalidateTag } from 'next/cache';
import { db } from '@/infra/database/db';
import { SystemClock } from '@/infra/system-clock';
import { GetDailyPhotoUseCase } from './application/get-daily-photo.use-case';
import { type PlayDailyInput, PlayDailyUseCase } from './application/play-daily.use-case';
import type { CloseFilter } from './domain/closest';
import type { FightFilter } from './domain/fight-filter';
import { type GroupKind, linkTeams as linked } from './domain/group';
import { namedFighters } from './domain/mentions';
import { teamsOf } from './domain/team';
import { FindFighterByNameUseCase } from './application/find-fighter-by-name.use-case';
import { FindPathUseCase } from './application/find-path.use-case';
import { GetClosestFightsUseCase } from './application/get-closest-fights.use-case';
import { GetDayRankingUseCase } from './application/get-day-ranking.use-case';
import { GetErasUseCase } from './application/get-eras.use-case';
import { GetTitleStretchesUseCase } from './application/get-title-stretches.use-case';
import { GetFightEventUseCase } from './application/get-fight-event.use-case';
import { GetFightIndexUseCase } from './application/get-fight-index.use-case';
import { GetFightUseCase } from './application/get-fight.use-case';
import { GetFighterIndexUseCase } from './application/get-fighter-index.use-case';
import { GetFighterUseCase } from './application/get-fighter.use-case';
import { GetFightsHomeUseCase } from './application/get-fights-home.use-case';
import { GetFightsHubUseCase } from './application/get-fights-hub.use-case';
import { GetGroupTablesUseCase } from './application/get-group-tables.use-case';
import { GetJudgeUseCase } from './application/get-judge.use-case';
import { GetJudgesUseCase } from './application/get-judges.use-case';
import { GetFighterStyleUseCase } from './application/get-fighter-style.use-case';
import { GetSimilarFightersUseCase } from './application/get-similar-fighters.use-case';
import { enoughSeen } from './domain/style';
import { GetGroupUseCase } from './application/get-group.use-case';
import { GetNumbersUseCase } from './application/get-numbers.use-case';
import { GetRankingTrailsUseCase } from './application/get-ranking-trails.use-case';
import { GetRankingsUseCase } from './application/get-rankings.use-case';
import { GetRecordsUseCase } from './application/get-records.use-case';
import { GetSignpostsUseCase } from './application/get-signposts.use-case';
import { GetStrangePathsUseCase } from './application/get-strange-paths.use-case';
import { GetTeamRecordUseCase } from './application/get-team-record.use-case';
import { ImportFightEventUseCase } from './application/import-fight-event.use-case';
import { ImportFighterProfilesUseCase } from './application/import-fighter-profiles.use-case';
import { ImportFighterRatingsUseCase } from './application/import-fighter-ratings.use-case';
import { ListFightEventsUseCase } from './application/list-fight-events.use-case';
import { SearchFightersUseCase } from './application/search-fighters.use-case';
import { SearchFightsUseCase } from './application/search-fights.use-case';
import { PrismaFightImporter } from './infra/prisma-fight-importer';
import { PrismaFightRepository } from './infra/prisma-fight-repository';

/**
 * Composition root of the fights module + the cache boundary.
 *
 * Finished fights change only when scripts/import-fights.mjs runs, so reads are cached for days
 * with the `fights` tag; each import and POST /api/revalidate refresh them at once. Nothing here
 * calls the data provider or the round judge: both were read once, at import.
 *
 * What reads whole tables is `'use cache: remote'`, one copy for every server; a plain `'use cache'` lives in a single
 * server, so it is only for one fighter, one fight or one event (`src/conventions/cache.spec.ts`).
 *
 * The shared cache is paid by the size of what is read, 8 KB at a time. A page there are thousands of never reads a whole
 * list: it reads `getSignposts`, `getDivisionTable`, or an answer about one fighter that is itself shared.
 */
export const FIGHTS_CACHE_TAG = 'fights';

/** The same cards serve every guess of every reader: the game itself is never cached, its data is. */
async function listFighterCards() {
  'use cache: remote';
  cached();
  return new PrismaFightRepository(db()).listFighterCards();
}

/** Everyone we saw enough of: a fighter's map and the page of who fights alike are both worked out from it. */
async function listStyles() {
  'use cache: remote';
  cached();
  return (await new PrismaFightRepository(db()).listStyles()).filter(enoughSeen);
}

/** Every title fight won, for the chart of each fighter's career. */
async function listTitleWins() {
  'use cache: remote';
  cached();
  return new PrismaFightRepository(db()).listTitleWins();
}

function wire() {
  const repository = new PrismaFightRepository(db());
  const importer = new PrismaFightImporter(db());
  return {
    getHub: new GetFightsHubUseCase(repository),
    getHome: new GetFightsHomeUseCase(repository),
    listEvents: new ListFightEventsUseCase(repository),
    getEvent: new GetFightEventUseCase(repository),
    getFight: new GetFightUseCase(repository),
    searchFights: new SearchFightsUseCase(repository),
    getFighter: new GetFighterUseCase(repository),
    searchFighters: new SearchFightersUseCase(repository),
    findFighterByName: new FindFighterByNameUseCase(repository),
    getRankings: new GetRankingsUseCase(repository),
    getRankingTrails: new GetRankingTrailsUseCase(repository),
    getRecords: new GetRecordsUseCase(repository),
    getSignposts: new GetSignpostsUseCase(),
    getClosestFights: new GetClosestFightsUseCase(repository),
    getDayRanking: new GetDayRankingUseCase(repository),
    findPath: new FindPathUseCase(repository),
    getStrangePaths: new GetStrangePathsUseCase(repository),
    playDaily: new PlayDailyUseCase({ listFighterCards }, new SystemClock()),
    getDailyPhoto: new GetDailyPhotoUseCase({ listFighterCards }, new SystemClock()),
    getFighterStyle: new GetFighterStyleUseCase({ listStyles }),
    getSimilarFighters: new GetSimilarFightersUseCase({ listStyles }),
    getEras: new GetErasUseCase(repository),
    getTitleStretches: new GetTitleStretchesUseCase({ listTitleWins }),
    getNumbers: new GetNumbersUseCase(repository),
    getJudges: new GetJudgesUseCase(repository),
    getJudge: new GetJudgeUseCase(repository),
    getGroupTables: new GetGroupTablesUseCase(repository),
    getGroup: new GetGroupUseCase(repository),
    getTeamRecord: new GetTeamRecordUseCase(repository),
    getFighterIndex: new GetFighterIndexUseCase(repository),
    getFightIndex: new GetFightIndexUseCase(repository),
    importEvent: new ImportFightEventUseCase(importer),
    importProfiles: new ImportFighterProfilesUseCase(importer),
    importRatings: new ImportFighterRatingsUseCase(importer),
  };
}

let container: ReturnType<typeof wire> | undefined;
/** The only place that builds concrete classes; nothing connects until a use case runs. */
function fights() {
  container ??= wire();
  return container;
}

function cached() {
  cacheLife('days');
  cacheTag(FIGHTS_CACHE_TAG);
}

export async function getFightsHub() {
  'use cache: remote';
  cached();
  return fights().getHub.execute();
}

export async function getFightEvents() {
  'use cache: remote';
  cached();
  return fights().listEvents.execute();
}

export async function getFightEvent(slug: string) {
  'use cache';
  cached();
  return fights().getEvent.execute({ slug });
}

export async function getFight(eventSlug: string, fightSlug: string) {
  'use cache';
  cached();
  return fights().getFight.execute({ eventSlug, fightSlug });
}

export async function getFightsHome() {
  'use cache: remote';
  cached();
  return fights().getHome.execute();
}

export async function getFightIndex() {
  'use cache: remote';
  cached();
  return fights().getFightIndex.execute();
}

export async function getFighter(slug: string) {
  'use cache';
  cached();
  return fights().getFighter.execute({ slug });
}

export async function getRankings() {
  'use cache: remote';
  cached();
  return fights().getRankings.execute();
}

/** The last three years of Elo of the top of every ranking, by slug. */
export async function getRankingTrails() {
  'use cache: remote';
  cached();
  return fights().getRankingTrails.execute();
}

export async function getRecords() {
  'use cache: remote';
  cached();
  return fights().getRecords.execute();
}

/** What the page of a fight or a fighter needs to link to the big lists, without reading them. */
export async function getSignposts() {
  'use cache: remote';
  cached();
  const [rankings, records, eras] = await Promise.all([getRankings(), getRecords(), getEras()]);
  return fights().getSignposts.execute({ rankings, records, eras });
}

/** Our ranking of one division; null when we have none. */
export async function getDivisionTable(slug: string) {
  'use cache: remote';
  cached();
  return (await getRankings())?.divisions.find((table) => table.slug === slug) ?? null;
}

/** How fights end, by year and by division, and how often the fighter our Elo favored won. */
export async function getNumbers() {
  'use cache: remote';
  cached();
  return fights().getNumbers.execute();
}

/** The official judges with enough fights, each next to the other judges and to our AI judge. */
export async function getJudges() {
  'use cache: remote';
  cached();
  return fights().getJudges.execute();
}

/** One official judge; null for a slug we don't have. */
export async function getJudge(slug: string) {
  'use cache: remote';
  cached();
  return fights().getJudge.execute({ slug });
}

/** The fights that split the judges the most: the closest of all, and at most `limit` of the picked list. */
export async function getClosestFights(filter: CloseFilter, limit: number) {
  'use cache: remote';
  cached();
  return fights().getClosestFights.execute({ filter, limit });
}

/** Our ranking of a division on any day of the past; null before the first import. */
export async function getDayRanking(day: string | null, division: string | null, limit: number) {
  'use cache: remote';
  cached();
  return fights().getDayRanking.execute({ day, division, limit });
}

/** The fewest wins from one fighter (a slug) to another. */
export async function findPath(from: string, to: string) {
  'use cache: remote';
  cached();
  return fights().findPath.execute({ from, to });
}

/** A few picked paths, and pairs to surprise the reader with. */
export async function getStrangePaths() {
  'use cache: remote';
  cached();
  return fights().getStrangePaths.execute();
}

/** The fighter of the day after these guesses. Not cached: it depends on what day it is. */
export function playDaily(input: PlayDailyInput) {
  return fights().playDaily.execute(input);
}

/** The drawing of the fighter of a day, for the server to blur: it gives the answer away. */
export function getDailyPhoto(day: string) {
  return fights().getDailyPhoto.execute({ day });
}

/** When a fighter was the last title-fight winner of a division. */
export async function getTitleStretches(slug: string) {
  'use cache: remote';
  cached();
  return fights().getTitleStretches.execute({ slug });
}

/** Every division with a history: who led it at the end of each year, and its title fights. */
export async function getEras() {
  'use cache: remote';
  cached();
  return fights().getEras.execute();
}

/** The tables of the countries or the teams, and the address and size of each one, in alphabetical order. */
export async function getGroupTables(kind: GroupKind) {
  'use cache: remote';
  cached();
  return fights().getGroupTables.execute({ kind });
}

/** One country or team: who is ranked today and its best ever, at most `limit` men and women. */
export async function getGroup(kind: GroupKind, slug: string, limit: number) {
  'use cache: remote';
  cached();
  return fights().getGroup.execute({ kind, slug, limit });
}

/** The team's record, with the latest `limit` fights and how many there are in all. */
export async function getTeamRecord(name: string, limit: number) {
  'use cache: remote';
  cached();
  return fights().getTeamRecord.execute({ name, limit });
}

/** The slugs of the teams with a page. */
async function listTeamPages() {
  'use cache: remote';
  cached();
  return (await getGroupTables('team')).all.map(({ slug }) => slug);
}

/** Adds the address of each team that has a page. */
export async function linkTeams<T extends { readonly name: string }>(
  teams: readonly T[],
): Promise<(T & { slug: string | null })[]> {
  if (teams.length === 0) return [];
  return linked(teams, new Set(await listTeamPages()));
}

/** The fighter's teams today. */
export const getTeamLinks = (field: string | null) => linkTeams(teamsOf(field));

export async function getFighterIndex() {
  'use cache: remote';
  cached();
  return fights().getFighterIndex.execute();
}

/** Fighters with a picture, in alphabetical order, for the credits. */
export async function getPicturedFighters() {
  return (await getFighterIndex()).filter((f) => f.photo !== null);
}

/** Fighters named in a story, at most `limit`, with their place in our ranking when they have one. */
export async function getFightersNamed(text: string, limit: number) {
  'use cache: remote';
  cached();
  const [index, rankings] = await Promise.all([getFighterIndex(), getRankings()]);
  return namedFighters(text, index, rankings, limit);
}

/** Free-text searches are not cached: the possible values are endless and the query is cheap. */
export function searchFights(name: string | null, filter: FightFilter, page: number) {
  return fights().searchFights.execute({ name, filter, page });
}

export function searchFighters(name: string | null, letter: string | null, page: number) {
  return fights().searchFighters.execute({ name, letter, page });
}

export function findFighterByName(name: string) {
  return fights().findFighterByName.execute({ name });
}

/** Stores one finished event and refreshes the public pages. Throws a ZodError on bad input. */
export async function importFightEvent(input: unknown) {
  const result = await fights().importEvent.execute(input);
  revalidateTag(FIGHTS_CACHE_TAG, { expire: 0 });
  return result;
}

/** Stores fighter profiles and refreshes the public pages. Throws a ZodError on bad input. */
export async function importFighterProfiles(input: unknown) {
  const result = await fights().importProfiles.execute(input);
  revalidateTag(FIGHTS_CACHE_TAG, { expire: 0 });
  return result;
}

/** Where a fighter's fights take place, and the star who fights the most alike. Null when we saw too little. */
export async function getFighterStyle(slug: string) {
  'use cache: remote';
  cached();
  return fights().getFighterStyle.execute(slug);
}

/** The slugs of the fighters with a page of who fights alike. */
export async function getStyleIndex() {
  return (await listStyles()).map(({ fighter }) => fighter.slug);
}

/** Who fights like a fighter: among the stars (an Elo of 2200 or more, once), or among everyone. */
export async function getSimilarFighters(slug: string, everyone: boolean, limit: number) {
  'use cache: remote';
  cached();
  return fights().getSimilarFighters.execute({ slug, everyone, limit });
}

/** Replaces every rating and refreshes the public pages. Throws a ZodError on bad input. */
export async function importFighterRatings(input: unknown) {
  const result = await fights().importRatings.execute(input);
  revalidateTag(FIGHTS_CACHE_TAG, { expire: 0 });
  return result;
}

export type { FighterStyleOutput as FighterStyle } from './application/get-fighter-style.use-case';
export type { SignpostsOutput as Signposts } from './application/get-signposts.use-case';
export type { SimilarFightersOutput as SimilarFighters } from './application/get-similar-fighters.use-case';
export {
  CONTROLS,
  type Habit,
  type HabitLine,
  type MainHabit,
  PLACES,
  STAR_ELO,
  type StyleMap,
  TARGETS,
} from './domain/style';
export type { FightFilter } from './domain/fight-filter';
export { type CloseFilter, parseCloseFilter } from './domain/closest';
export { GUESSES, type GuessRow, type Mark, type Trait } from './domain/daily';
export type { PlayDailyOutput } from './application/play-daily.use-case';
export { parseDay, type SinceThen } from './domain/time-machine';
export type { ClosestFightsOutput as ClosestFights } from './application/get-closest-fights.use-case';
export type { DayRankingOutput as DayRanking } from './application/get-day-ranking.use-case';
export type { StrangePathsOutput as StrangePaths } from './application/get-strange-paths.use-case';
export { FIGHT_FILTERS } from './domain/fight-filter';
export { yearsOf } from './domain/fight';
export { MAX_NAME_LENGTH, parseFilter, parseLetter, parseName } from './application/search-input';
export type { FightsHomeOutput as FightsHome } from './application/get-fights-home.use-case';
export type { FightsHubOutput as FightsHub } from './application/get-fights-hub.use-case';
export type * from './domain/fight';
export type * from './domain/fighter';
export type {
  DivisionLead,
  EloPeak,
  EloTrails,
  FightElo,
  FighterRating,
  OfficialRank,
  RankedFighter,
  Rankings,
  RankingTable,
  RatingChange,
} from './domain/rating';
export type { CareerEntry } from './domain/career';
export * as career from './domain/career';
export { divisionName, stanceName } from './domain/division';
export { type EloReason, eloReason } from './domain/elo-reason';
export type { DivisionEras, Era, EraYear, Reign, TitleStretch } from './domain/era';
export * as eras from './domain/era';
export * as group from './domain/group';
export type { AllTimeStanding, GroupKind, RatedFighter, Standing } from './domain/group';
export * as gyms from './domain/gym';
export type { Band, Endings } from './domain/numbers';
export * as judges from './domain/judge';
export type { JudgeRef, JudgeTally, Share, SplitCard } from './domain/judge';
export type { JudgeOutput as JudgeView } from './application/get-judge.use-case';
export type { JudgesOutput as JudgesView } from './application/get-judges.use-case';
export type { Stint, TeamThen } from './domain/gym';
export type { TeamFight, TeamRecord } from './domain/team-record';
export * as headlines from './domain/headlines';
export { type Gap, widestGaps } from './domain/gap';
export * as matchups from './domain/matchup';
export type { Matchup, SharedOpponent } from './domain/matchup';
export { hasCredit } from './domain/photo';
export * as rating from './domain/rating';
export * as scoring from './domain/scoring';
export * as story from './domain/story';
