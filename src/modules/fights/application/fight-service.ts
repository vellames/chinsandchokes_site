import { type Page, pageCount } from '@/modules/news/domain/pagination';
import { isValidSlug } from '@/modules/news/domain/slug';
import type { FighterProfile, FighterSummary } from '../domain/fighter';
import type { Agreement, EventSummary, Fight, FightSummary } from '../domain/fight';
import {
  allTime,
  type AllTimeStanding,
  type Group,
  type GroupKind,
  groupsOf,
  type Standing,
  standings,
  TEAM_IN_TABLE,
} from '../domain/group';
import {
  type EloPeak,
  POUND_FOR_POUND_SIZE,
  type RankedFighter,
  type Rankings,
  toRankings,
} from '../domain/rating';
import { teamRecord, type TeamRecord, trainedAt } from '../domain/team-record';
import { FIGHT_FILTERS, type FightFilter, type FightRepository } from './fight-repository';

export const FIGHT_PAGE_SIZE = 40;
export const FIGHTER_PAGE_SIZE = 60;
export const MAX_NAME_LENGTH = 60;
const LEADERS = 5;
const PEAKS = 5;
const HOME_FIGHTS = 4;
const RECORDS = 20;
/** A number from one or two nights says little, so beating it is no upset. */
const ENOUGH_NIGHTS = 3;
/** The home page picks its scorecard among the newest fights our AI judge saw differently. */
const RECENT_DISAGREEMENTS = 10;
/** A card can be on the site before its ratings are, so look a few events back. */
const RECENT_EVENTS = 3;
const DISAGREEMENTS = 3;

export interface FightsHub {
  readonly events: readonly EventSummary[];
  readonly latest: {
    readonly event: EventSummary;
    readonly fights: readonly FightSummary[];
  } | null;
  readonly disagreements: readonly FightSummary[];
  readonly agreement: Agreement;
}

export interface FightsHome {
  /** Men's pound for pound top five with their Elo after every fight. Null before the first ratings import. */
  readonly leaders: { readonly fighters: readonly RankedFighter[]; readonly listed: number } | null;
  readonly rankings: Rankings | null;
  readonly peaks: readonly EloPeak[];
  /** The top of the newest card that moved the ratings. */
  readonly moves: {
    readonly event: EventSummary;
    readonly card: readonly FightSummary[];
    readonly top: readonly FightSummary[];
  } | null;
  /** A recent fight our AI judge saw differently, with its scorecards, and two more. */
  readonly disagreement: { readonly feature: Fight; readonly more: readonly FightSummary[] } | null;
}

/** Use cases of the fight analysis section. */
export function createFightService({ repository }: { repository: FightRepository }) {
  const disagreed = (limit: number) =>
    repository.search({ name: null, filter: 'disagreed', limit, offset: 0 });

  async function latestMoves(events: readonly EventSummary[]): Promise<FightsHome['moves']> {
    for (const event of events.slice(0, RECENT_EVENTS)) {
      const card = await repository.listEventFights(event.slug);
      const top = card.filter((f) => f.elo?.sides.a && f.elo.sides.b).slice(0, HOME_FIGHTS);
      if (top.length > 0) return { event, card, top };
    }
    return null;
  }

  /** A title fight when there is a recent one, else the newest. */
  async function pickDisagreement(
    recent: readonly FightSummary[],
  ): Promise<FightsHome['disagreement']> {
    const pick = recent.find((f) => f.isTitle) ?? recent[0];
    const feature = pick && (await repository.findFight(pick.event.slug, pick.slug));
    return feature
      ? { feature, more: recent.filter((f) => f.id !== feature.id).slice(0, 2) }
      : null;
  }

  return {
    async getHub(): Promise<FightsHub> {
      const [events, disagreements, agreement] = await Promise.all([
        repository.listEvents(),
        disagreed(DISAGREEMENTS),
        repository.agreement(),
      ]);
      const event = events[0];
      const latest = event ? { event, fights: await repository.listEventFights(event.slug) } : null;
      return { events, latest, disagreements: disagreements.items, agreement };
    },

    async getEvent(
      slug: string,
    ): Promise<{ event: EventSummary; fights: readonly FightSummary[] } | null> {
      if (!isValidSlug(slug)) return null;
      const event = await repository.findEvent(slug);
      return event ? { event, fights: await repository.listEventFights(slug) } : null;
    },

    async getFight(
      eventSlug: string,
      fightSlug: string,
    ): Promise<{ fight: Fight; more: readonly FightSummary[] } | null> {
      if (!isValidSlug(eventSlug) || !isValidSlug(fightSlug)) return null;
      const fight = await repository.findFight(eventSlug, fightSlug);
      if (!fight) return null;
      const card = await repository.listEventFights(eventSlug);
      return { fight, more: card.filter((f) => f.id !== fight.id) };
    },

    /** Page 1 always exists (possibly empty); a page past the end is "not found". */
    async search(
      name: string | null,
      filter: FightFilter,
      page: number,
    ): Promise<Page<FightSummary> | null> {
      const { items, total } = await repository.search({
        name,
        filter,
        limit: FIGHT_PAGE_SIZE,
        offset: (page - 1) * FIGHT_PAGE_SIZE,
      });
      const pages = pageCount(total, FIGHT_PAGE_SIZE);
      return page > pages ? null : { items, page, pageCount: pages, total };
    },

    async getHome(): Promise<FightsHome> {
      const [ranked, events, { items }, peaks] = await Promise.all([
        repository.listRanked(),
        repository.listEvents(),
        disagreed(RECENT_DISAGREEMENTS),
        repository.listPeaks(PEAKS),
      ]);
      const rankings = ranked && toRankings(ranked.fighters, ranked.asOf);
      const pound = rankings?.poundForPound[0];
      const fighters = pound?.fighters.slice(0, LEADERS) ?? [];
      return {
        leaders: pound
          ? { fighters, listed: Math.min(pound.fighters.length, POUND_FOR_POUND_SIZE) }
          : null,
        rankings,
        peaks,
        moves: await latestMoves(events),
        disagreement: await pickDisagreement(items),
      };
    },

    async getFighter(slug: string): Promise<FighterProfile | null> {
      return isValidSlug(slug) ? repository.findFighter(slug) : null;
    },

    /** Same paging rules as `search`. */
    async searchFighters(
      name: string | null,
      letter: string | null,
      page: number,
    ): Promise<Page<FighterSummary> | null> {
      const { items, total } = await repository.searchFighters({
        name,
        letter,
        limit: FIGHTER_PAGE_SIZE,
        offset: (page - 1) * FIGHTER_PAGE_SIZE,
      });
      const pages = pageCount(total, FIGHTER_PAGE_SIZE);
      return page > pages ? null : { items, page, pageCount: pages, total };
    },

    /** The one fighter a typed name (or slug) means, or null when it could be several or nobody. */
    async findByName(
      name: string,
    ): Promise<{ fighter: FighterSummary | null; choices: readonly FighterSummary[] }> {
      const { items } = await repository.searchFighters({
        name,
        letter: null,
        limit: FIGHTER_PAGE_SIZE,
        offset: 0,
      });
      // Two fighters can share a name, never a slug.
      const same =
        [
          items.filter((f) => f.slug === name),
          items.filter((f) => f.name.toLowerCase() === name.toLowerCase()),
          items,
        ].find((l) => l.length > 0) ?? [];
      return { fighter: same.length === 1 ? (same[0] ?? null) : null, choices: items };
    },

    async getRankings(): Promise<Rankings | null> {
      const ranked = await repository.listRanked();
      return ranked && toRankings(ranked.fighters, ranked.asOf);
    },

    /** The best numbers ever reached and the wins our Elo expected least. */
    async getRecords(): Promise<{
      peaks: readonly EloPeak[];
      upsets: readonly FightSummary[];
      years: readonly EloPeak[];
    }> {
      const [peaks, upsets, years] = await Promise.all([
        repository.listPeaks(RECORDS),
        repository.listUpsets(RECORDS, ENOUGH_NIGHTS),
        repository.listYearLeaders(),
      ]);
      return { peaks, upsets, years };
    },

    /** Everyone by country or team, with the table of today and the all-time one. */
    async getGroups(
      kind: GroupKind,
    ): Promise<{
      groups: readonly Group[];
      rankings: Rankings | null;
      today: readonly Standing[];
      ever: readonly AllTimeStanding[];
    }> {
      const [roster, ranked] = await Promise.all([
        repository.listRoster(),
        repository.listRanked(),
      ]);
      const rankings = ranked && toRankings(ranked.fighters, ranked.asOf);
      const groups = groupsOf(kind, roster, rankings);
      return {
        groups,
        rankings,
        today: standings(groups, rankings, kind === 'team' ? TEAM_IN_TABLE : 1),
        ever: allTime(groups, roster),
      };
    },

    /** What the team did in the fights we can tie to it. */
    async getTeamRecord(name: string): Promise<TeamRecord | null> {
      const people = trainedAt(name, await repository.listGyms());
      if (people.length === 0) return null;
      return teamRecord(
        name,
        new Map(people.map((p) => [p.slug, p.gyms])),
        await repository.listFightsOf(people.map((p) => p.slug)),
      );
    },

    getFighterIndex() {
      return repository.listFighterIndex();
    },

    getFightIndex() {
      return repository.listFightIndex();
    },

    getEvents() {
      return repository.listEvents();
    },
  };
}

export type FightService = ReturnType<typeof createFightService>;

export function parseFilter(value: string | string[] | undefined): FightFilter {
  return FIGHT_FILTERS.find((f) => f === value) ?? 'all';
}

/** Years with at least one event, in the order of the list (newest first). */
export function yearsOf(events: readonly EventSummary[]): string[] {
  return [...new Set(events.map((event) => event.date.slice(0, 4)))];
}

export function parseLetter(value: string | string[] | undefined): string | null {
  return typeof value === 'string' && /^[a-z]$/.test(value) ? value : null;
}

/** A search box value: trimmed, single-spaced and short, or null when there is nothing to look for. */
export function parseName(value: string | string[] | undefined): string | null {
  const text = (Array.isArray(value) ? value[0] : value)
    ?.trim()
    .replace(/\s+/g, ' ')
    .slice(0, MAX_NAME_LENGTH);
  return text ? text : null;
}
