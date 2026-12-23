import type { FighterRef } from './fight';
import type { RankedFighter, Rankings } from './rating';

interface Named {
  readonly slug: string;
  readonly name: string;
}

const LETTER = /[\p{L}\p{N}]/u;

/** Position of a full name in a text, not counting names that only start or end the same way. -1 when it isn't there. */
function find(text: string, name: string): number {
  for (let at = text.indexOf(name); at >= 0; at = text.indexOf(name, at + 1)) {
    if (!LETTER.test(text[at - 1] ?? ' ') && !LETTER.test(text[at + name.length] ?? ' ')) return at;
  }
  return -1;
}

/** Fighters named in full in a text, in the order they show up. A name two fighters share is left out: it could be either. */
export function mentioned<T extends Named>(text: string, fighters: readonly T[]): T[] {
  const count = new Map<string, number>();
  for (const { name } of fighters) count.set(name, (count.get(name) ?? 0) + 1);
  return fighters
    .filter(({ name }) => name.includes(' ') && count.get(name) === 1)
    .map((fighter) => ({ fighter, at: find(text, fighter.name) }))
    .filter(({ at }) => at >= 0)
    .sort((x, y) => x.at - y.at)
    .map(({ fighter }) => fighter);
}

export type NamedFighter = FighterRef & { readonly ranked: RankedFighter | null };

/** Fighters named in a story, at most `limit`, with their place in our ranking when they have one. */
export function namedFighters(
  text: string,
  fighters: readonly FighterRef[],
  rankings: Pick<Rankings, 'divisions'> | null,
  limit: number,
): NamedFighter[] {
  const ranked = new Map(
    rankings?.divisions.flatMap((table) => table.fighters.map((f) => [f.fighter.slug, f] as const)),
  );
  return mentioned(text, fighters)
    .slice(0, limit)
    .map(({ slug, name, shortName, country, photo }) => ({
      slug,
      name,
      shortName,
      country,
      photo,
      ranked: ranked.get(slug) ?? null,
    }));
}
