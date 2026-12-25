import type { Messages } from '..';

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: "Classements UFC selon l'Elo\u00a0: pound for pound et toutes les catégories",
    description:
      'Qui est vraiment le meilleur\u00a0? Nos propres classements UFC, calculés à partir de tous les résultats depuis 1993\u00a0: pound for pound et toutes les catégories.',
  },
  empty: { title: 'Les classements arrivent', text: 'Les premières listes seront bientôt ici.' },
  title: 'Classements',
  intro:
    'Ici, personne ne vote. Nos chiffres viennent uniquement des résultats\u00a0: qui a battu qui, et comment.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day: string) => `Combats jusqu'au ${day}`,
  howEloWorks: 'Comment marche notre Elo',
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'Sur cette page',
  poundForPound: {
    title: 'Pound for pound',
    text: "Les meilleurs, toutes catégories confondues, quel que soit leur poids. Hommes et femmes ne s'affrontent jamais\u00a0: chacun a donc sa liste.",
    /** The label of the two buttons that pick the list. */
    list: 'Liste',
    men: 'Hommes',
    women: 'Femmes',
    /** `name` is the list: "Men's pound for pound". */
    seeAll: (fighters: number, name: string) => `Voir les ${fighters}\u00a0: ${name}`,
  },
  divisions: {
    men: 'Catégories hommes',
    women: 'Catégories femmes',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top: number, day: string) =>
      `Le top ${top} de chacune. Sous chaque nom, la place au classement officiel de l'UFC du ${day}, uniquement pour repère.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'Autres classements',
    leagues: {
      title: "Au-delà de l'UFC",
      note: "Les meilleurs du PFL, du KSW, de l'Oktagon et du Rizin.",
    },
    countries: {
      title: 'Par pays',
      note: "Qui a les meilleurs combattants, aujourd'hui et dans l'histoire.",
    },
    teams: { title: 'Par équipe', note: "Les meilleures salles du moment, et qui s'y entraîne." },
    eras: {
      title: 'Qui a régné sur chaque catégorie',
      note: 'Notre n°\u00a01 à la fin de chaque année, à côté des combats pour le titre.',
    },
    timeMachine: {
      title: "Le classement à n'importe quel jour",
      note: 'Choisissez un jour depuis 1993 et voyez qui était en tête.',
    },
  },
  elo: {
    text: "Une victoire, et le chiffre monte. Une victoire contre quelqu'un de fort, et il monte encore plus. La manière de gagner compte aussi, tout comme la durée d'une absence.",
    link: "Lire l'explication complète",
  },
  list: {
    /** `name` is the list: "Lightweight", "Men's pound for pound". */
    metaTitle: (name: string) => `Classement UFC selon l'Elo\u00a0: ${name}`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names: readonly string[], more: number) =>
      `Notre propre classement, à partir des seuls résultats\u00a0: ${names.join(', ')} et ${more} de plus.`,
    all: 'Tous les classements',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters: number, day: string) =>
      `${fighters} ${fighters < 2 ? 'combattant' : 'combattants'}, dans l'ordre de notre Elo. Combats jusqu'au ${day}. <link>Comment ça marche</link>`,
    /** The label of the links to every other list. */
    lists: 'Classements',
    official: (day: string) =>
      `Le classement UFC est celui que l'UFC a publié le ${day}. Nous le montrons pour repère\u00a0; il ne change pas nos chiffres.`,
  },
};
