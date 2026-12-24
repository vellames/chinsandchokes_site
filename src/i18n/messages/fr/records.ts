import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: "Records UFC selon l'Elo\u00a0: meilleurs chiffres et plus grosses surprises",
    description:
      "L'Elo le plus haut jamais atteint par un combattant de l'UFC, et les victoires que notre Elo attendait le moins.",
  },
  title: "Records selon l'Elo",
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    "Les meilleurs chiffres jamais atteints par un combattant de l'UFC, et les victoires que notre Elo attendait le moins. <link>Comment marche notre Elo</link>",
  empty: 'Les records apparaîtront ici après la première mise à jour des Elo.',
  upsets: {
    title: 'Les plus grosses surprises',
    text: 'Les chances sont celles que notre Elo donnait au vainqueur juste avant le combat. Les deux avaient au moins trois soirées notées derrière eux.',
    beat: (winner: string, loser: string) => `${winner} a battu ${loser}`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
    percent: (value: number) => `${value}\u00a0%`,
    /** Under the percentage. Must stay short. */
    chance: 'de chances',
  },
  peaks: {
    title: 'Les Elo les plus hauts jamais atteints',
    text: "Le meilleur chiffre de chaque combattant juste après un combat, en n'utilisant que ce qui s'était passé jusqu'à ce soir-là.",
    after: (event: string, day: string) => `Après ${event}, ${day}`,
  },
  years: {
    title: 'Le meilleur Elo de chaque année',
    text: "Parmi tous ceux qui ont combattu cette année-là, le chiffre le plus haut après le dernier combat de l'année.",
  },
};
