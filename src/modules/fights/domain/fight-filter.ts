/** The lists of fights a reader can ask for. */
export const FIGHT_FILTERS = ['all', 'decisions', 'finishes', 'disagreed'] as const;
export type FightFilter = (typeof FIGHT_FILTERS)[number];
