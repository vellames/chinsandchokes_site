import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: 'Combattants\u00a0: palmarès, stats et tous les combats',
    description:
      "Trouvez n'importe quel combattant passé par l'UFC\u00a0: palmarès professionnel, stats, et chaque combat round par round.",
  },
  title: 'Combattants',
  intro:
    "Tous ceux qui ont combattu à l'UFC, aux Contender Series ou à Road to UFC. Ouvrez un nom pour le palmarès, les chiffres et chaque combat.",
  search: 'Nom du combattant',
  submit: 'Rechercher',
  /** The name of the row of letters, for screen readers. */
  letters: 'Première lettre du prénom',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total: number, name: string | null, letter: string | null) =>
    `${total.toLocaleString('fr')} ${total < 2 ? 'combattant' : 'combattants'}${name ? ` pour «\u00a0${name}\u00a0»` : ''}${letter ? ` commençant par ${letter.toUpperCase()}` : ''}`,
  none: "Personne ne correspond. Vérifiez l'orthographe, ou essayez seulement le nom de famille.",
  /** The links to the page before and the page after. */
  previous: 'Précédent',
  next: 'Suivant',
};
