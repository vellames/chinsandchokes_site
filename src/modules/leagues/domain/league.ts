import type { FighterRef } from '@/modules/fights/domain/fight';

/** A promotion other than the UFC that has its own ranking here. */
export interface LeagueRef {
  readonly slug: string;
  readonly name: string;
  readonly shortName: string;
}

export interface LeagueFighter {
  readonly rank: number;
  readonly name: string;
  readonly country: string | null;
  /** The fighter's page here; null for someone who never fought in the UFC. */
  readonly page: Pick<FighterRef, 'slug' | 'shortName' | 'photo'> | null;
  readonly elo: number;
  /** How far the real number can easily be from ours, up or down. */
  readonly margin: number;
  /** Record in this promotion only. */
  readonly wins: number;
  readonly losses: number;
  readonly draws: number;
  readonly lastFight: string;
}

export interface LeagueDivision {
  readonly name: string;
  readonly fighters: readonly LeagueFighter[];
}

export interface League extends LeagueRef {
  /** Last fight day counted. */
  readonly asOf: string;
  /** How the ranking did on the promotion's own fights, each predicted with only what came before it. */
  readonly test: { readonly fights: number; readonly favoriteWon: number; readonly since: number };
  readonly divisions: readonly LeagueDivision[];
}

/** A row as it is stored: a fighter with the division. */
export type LeagueRow = LeagueFighter & { readonly division: string };

/** From the lightest to the heaviest, the men first. */
const ORDER = [
  'Flyweight',
  'Bantamweight',
  'Featherweight',
  'Lightweight',
  'Welterweight',
  'Middleweight',
  'Light Heavyweight',
  'Heavyweight',
  "Women's Strawweight",
  "Women's Flyweight",
  "Women's Bantamweight",
  "Women's Featherweight",
  "Women's Lightweight",
];
const place = (division: string) => {
  const found = ORDER.indexOf(division);
  return found === -1 ? ORDER.length : found;
};

/** The rows of a promotion as one table per division, each by rank. */
export function toDivisions(rows: readonly LeagueRow[]): LeagueDivision[] {
  const byName = new Map<string, LeagueFighter[]>();
  for (const { division, ...fighter } of rows) {
    byName.set(division, [...(byName.get(division) ?? []), fighter]);
  }
  return [...byName]
    .map(([name, fighters]) => ({
      name,
      fighters: fighters.toSorted((a, b) => a.rank - b.rank),
    }))
    .toSorted((a, b) => place(a.name) - place(b.name) || a.name.localeCompare(b.name));
}

/** "8-0", or "8-0-1" with draws: the usual way to write a record. */
export function record({ wins, losses, draws }: LeagueFighter): string {
  return draws > 0 ? `${wins}-${losses}-${draws}` : `${wins}-${losses}`;
}

/** How often the fighter our Elo favored won, from 0 to 100. */
export function accuracy({ test }: Pick<League, 'test'>): number {
  return Math.round((100 * test.favoriteWon) / test.fights);
}

/** The usual margin of a promotion: the middle one of its fighters. */
export function usualMargin({ divisions }: Pick<League, 'divisions'>): number {
  const margins = divisions
    .flatMap(({ fighters }) => fighters.map((f) => f.margin))
    .toSorted((a, b) => a - b);
  return margins[Math.floor(margins.length / 2)] ?? 0;
}
