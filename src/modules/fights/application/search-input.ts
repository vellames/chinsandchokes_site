import { FIGHT_FILTERS, type FightFilter } from '../domain/fight-filter';

export const MAX_NAME_LENGTH = 60;

export function parseFilter(value: string | string[] | undefined): FightFilter {
  return FIGHT_FILTERS.find((f) => f === value) ?? 'all';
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
