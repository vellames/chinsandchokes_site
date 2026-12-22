import { type Page, pageCount } from "@/modules/news/domain/pagination";
import { isValidSlug } from "@/modules/news/domain/slug";
import type { FighterProfile, FighterSummary } from "../domain/fighter";
import type { Agreement, EventSummary, Fight, FightSummary } from "../domain/fight";
import { FIGHT_FILTERS, type FightFilter, type FightRepository } from "./fight-repository";

export const FIGHT_PAGE_SIZE = 40;
export const FIGHTER_PAGE_SIZE = 60;
export const MAX_NAME_LENGTH = 60;
const HOME_FIGHTS = 5;
const DISAGREEMENTS = 3;

export interface FightsHub {
  readonly events: readonly EventSummary[];
  readonly latest: { readonly event: EventSummary; readonly fights: readonly FightSummary[] } | null;
  readonly disagreements: readonly FightSummary[];
  readonly agreement: Agreement;
}

export interface FightsTeaser {
  /** The fight shown with its scorecards. */
  readonly feature: Fight;
  readonly more: readonly FightSummary[];
}

/** Use cases of the fight analysis section. */
export function createFightService({ repository }: { repository: FightRepository }) {
  const disagreed = (limit: number) => repository.search({ name: null, filter: "disagreed", limit, offset: 0 });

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

    async getEvent(slug: string): Promise<{ event: EventSummary; fights: readonly FightSummary[] } | null> {
      if (!isValidSlug(slug)) return null;
      const event = await repository.findEvent(slug);
      return event ? { event, fights: await repository.listEventFights(slug) } : null;
    },

    async getFight(eventSlug: string, fightSlug: string): Promise<{ fight: Fight; more: readonly FightSummary[] } | null> {
      if (!isValidSlug(eventSlug) || !isValidSlug(fightSlug)) return null;
      const fight = await repository.findFight(eventSlug, fightSlug);
      if (!fight) return null;
      const card = await repository.listEventFights(eventSlug);
      return { fight, more: card.filter((f) => f.id !== fight.id) };
    },

    /** Page 1 always exists (possibly empty); a page past the end is "not found". */
    async search(name: string | null, filter: FightFilter, page: number): Promise<Page<FightSummary> | null> {
      const { items, total } = await repository.search({
        name,
        filter,
        limit: FIGHT_PAGE_SIZE,
        offset: (page - 1) * FIGHT_PAGE_SIZE,
      });
      const pages = pageCount(total, FIGHT_PAGE_SIZE);
      return page > pages ? null : { items, page, pageCount: pages, total };
    },

    /** Home page strip: the latest fight our AI judge saw differently, then the top of the latest card. */
    async getTeaser(): Promise<FightsTeaser | null> {
      const [events, { items }] = await Promise.all([repository.listEvents(), disagreed(1)]);
      const card = events[0] ? await repository.listEventFights(events[0].slug) : [];
      const pick = items[0] ?? card[0];
      if (!pick) return null;
      const feature = await repository.findFight(pick.event.slug, pick.slug);
      return feature ? { feature, more: card.filter((f) => f.id !== feature.id).slice(0, HOME_FIGHTS) } : null;
    },

    async getFighter(slug: string): Promise<FighterProfile | null> {
      return isValidSlug(slug) ? repository.findFighter(slug) : null;
    },

    /** Same paging rules as `search`. */
    async searchFighters(name: string | null, letter: string | null, page: number): Promise<Page<FighterSummary> | null> {
      const { items, total } = await repository.searchFighters({
        name,
        letter,
        limit: FIGHTER_PAGE_SIZE,
        offset: (page - 1) * FIGHTER_PAGE_SIZE,
      });
      const pages = pageCount(total, FIGHTER_PAGE_SIZE);
      return page > pages ? null : { items, page, pageCount: pages, total };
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
  return FIGHT_FILTERS.find((f) => f === value) ?? "all";
}

/** Years with at least one event, in the order of the list (newest first). */
export function yearsOf(events: readonly EventSummary[]): string[] {
  return [...new Set(events.map((event) => event.date.slice(0, 4)))];
}

export function parseLetter(value: string | string[] | undefined): string | null {
  return typeof value === "string" && /^[a-z]$/.test(value) ? value : null;
}

/** A search box value: trimmed, single-spaced and short, or null when there is nothing to look for. */
export function parseName(value: string | string[] | undefined): string | null {
  const text = (Array.isArray(value) ? value[0] : value)?.trim().replace(/\s+/g, " ").slice(0, MAX_NAME_LENGTH);
  return text ? text : null;
}
