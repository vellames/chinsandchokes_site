import { type FighterSummary, findFighterByName } from '@/modules/fights';

export const MOST_CHOICES = 12;

export interface FoundFighter {
  /** What the reader typed, or the slug in the address. */
  readonly name: string;
  readonly fighter: FighterSummary | null;
  /** What goes back in the box. */
  readonly value: string;
  /** Who it could be, when it isn't clear. */
  readonly choices: readonly FighterSummary[];
}

/** Who a name typed in a box means. */
export async function lookUpFighter(name: string): Promise<FoundFighter> {
  const { fighter, choices } = await findFighterByName(name);
  // The box keeps the slug of a fighter with a namesake, or submitting it would ask again which one.
  const shared = fighter?.slug === name && (await findFighterByName(fighter.name)).fighter === null;
  return {
    name,
    fighter,
    value: fighter && !shared ? fighter.name : name,
    choices: choices.slice(0, MOST_CHOICES),
  };
}
