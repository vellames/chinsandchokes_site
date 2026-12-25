import type { Messages } from '..';
import { formatNumber } from '@/core/format';

const number = (value: number) => formatNumber(value, 'fr');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: "Qui est le meilleur hors de l'UFC\u00a0? Classements PFL, KSW, Oktagon et Rizin",
    description:
      "Nos propres classements du PFL, du KSW, de l'Oktagon et du Rizin, catégorie par catégorie, uniquement à partir des résultats.",
  },
  empty: { title: 'Les classements arrivent', text: 'Les premières listes seront bientôt ici.' },
  /** The way back to the UFC rankings. */
  ufc: 'Classements UFC',
  title: "Au-delà de l'UFC",
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day: string) =>
    `Qui est le meilleur au PFL, au KSW, à l'Oktagon et au Rizin\u00a0? Le même Elo que dans nos classements UFC, uniquement à partir des résultats. Combats jusqu'au ${day}.`,
  /** The label of the links to each promotion. */
  promotions: 'Organisations',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent: number, fights: number, since: number) =>
    `Depuis ${since}, le favori de notre Elo a gagné ${percent}\u00a0% de ${number(fights)} combats.`,
  /** The title of the list of leaders. */
  leaders: (name: string) => `N°\u00a01 de chaque catégorie, ${name}`,
  seeAll: (name: string) => `Voir les classements ${name}`,
  how: {
    title: 'Qui est classé',
    who: "Il faut deux combats dans l'organisation, le dernier dans les 18 derniers mois, et aucun combat plus récent ailleurs à notre connaissance. Une catégorie doit compter cinq noms de ce type.",
    missing:
      "Nous avons testé les chiffres sur des combats passés, avec seulement ce qui s'était produit avant chacun. Quelqu'un qui vient de prendre sa retraite ou de changer d'organisation peut encore apparaître.",
    link: 'Comment marche notre Elo',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name: string) => `Classements ${name} selon l'Elo`,
    metaDescription: (name: string, divisions: number) =>
      `Les meilleurs, ${name}, dans ${divisions} catégories, selon notre Elo\u00a0: uniquement les résultats, avec la marge de chaque chiffre.`,
    all: 'Toutes les organisations',
    title: (name: string) => `Classements ${name}`,
    intro: (name: string, day: string) =>
      `Le top 10 de chaque catégorie selon notre Elo. Il compte tous les combats professionnels que nous connaissons, pas seulement ceux de l'organisation (${name}). Combats jusqu'au ${day}.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points: number) =>
      `Le chiffre sous chaque Elo est sa marge. Deux fois sur trois, le vrai niveau devrait s'y trouver. Ici, elle est en général d'environ ±${points}, donc deux voisins de liste sont souvent trop proches pour être départagés.`,
    note: "Le bilan ne compte que les combats dans cette organisation. La page de quelqu'un qui a combattu à l'UFC montre l'Elo après son dernier combat là-bas\u00a0: ce chiffre peut donc être différent.",
  },
  table: {
    fighter: 'Combattant',
    elo: 'Notre Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record: string, day: string) => `${record} ici, dernier combat le ${day}`,
  },
};
