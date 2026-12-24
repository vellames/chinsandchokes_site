import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "des poids légers"; a list that isn't a weight class reads "en catchweight". */
const ofDivision = (division: string) =>
  /^poids /i.test(division) ? `des ${lower(division)}` : `en ${lower(division)}`;

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Chaque combattant de notre top ${top} d'une catégorie rapporte des points\u00a0: ${first} pour le n°\u00a01, ${second} pour le n°\u00a02, et ainsi de suite jusqu'à 1 pour le n°\u00a0${top}.`;

const through = (day: string | null) => (day ? ` Combats jusqu'au ${day}.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `, avec ${names.join(', ')}${more ? " et d'autres" : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: 'Tous les classements',
  empty: {
    title: 'Le tableau arrive',
    text: 'Il apparaîtra ici après la première mise à jour des Elo.',
  },
  today: "Aujourd'hui",
  /** After the number of a row. Must stay short. */
  points: 'points',
  /** A few names in a row. */
  names: (names: readonly string[]) => names.join(', '),
  countries: {
    meta: {
      title: "Classement UFC par pays\u00a0: aujourd'hui et dans l'histoire",
      description:
        "Quel pays a les meilleurs combattants de l'UFC\u00a0? Tous les pays classés selon notre Elo, aujourd'hui et dans l'histoire de l'UFC.",
    },
    title: 'Classement par pays',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `Quel pays a les meilleurs combattants de l'UFC, aujourd'hui et dans l'histoire. Ouvrez un pays pour voir ses combattants.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count: number, top: number, name: string, rank: number, division: string) =>
      `${count} dans le top ${top}. En tête\u00a0: ${name}, n°\u00a0${rank} ${ofDivision(division)}`,
    ever: {
      title: "Dans l'histoire",
      text: (men: number, women: number) =>
        `Combien chaque pays compte de noms parmi les ${men} meilleurs hommes et les ${women} meilleures femmes de l'histoire de l'UFC, selon l'Elo le plus haut atteint.`,
      /** After the number of a row. Must stay short. */
      unit: 'des meilleurs',
    },
    note: "L'Angleterre, l'Écosse, le pays de Galles et l'Irlande du Nord comptent pour le Royaume-Uni, car nos données ne les distinguent pas toujours. Le pays est celui sous lequel chaque combattant est répertorié aujourd'hui.",
    all: 'Tous les pays',
  },
  country: {
    metaTitle: (country: string) =>
      `${country}\u00a0: les meilleurs combattants UFC, aujourd'hui et dans l'histoire`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country: string, names: readonly string[], more: boolean) =>
      `${country}\u00a0: ses combattants UFC selon notre Elo, aujourd'hui et dans l'histoire${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'Les équipes de MMA classées selon leurs combattants UFC',
      description:
        'Quelle salle a les meilleurs combattants UFC en ce moment\u00a0? Toutes les équipes classées selon notre Elo, avec une page pour chacune.',
    },
    title: 'Classement par équipe',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `Quelle salle a les meilleurs combattants UFC en ce moment. Ouvrez une équipe pour voir qui s'y entraîne.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top: number, first: number, second: number, least: number) =>
      `${earns(top, first, second)} Une équipe doit en compter au moins ${least} pour figurer ici.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count: number, top: number, names: readonly string[], more: number) =>
      `${count} dans le top ${top}\u00a0: ${names.join(', ')}${more > 0 ? ` et ${more} de plus` : ''}`,
    noAllTime:
      "Il n'y a pas de tableau historique\u00a0: pour beaucoup de vieux combats, nous ne savons pas où le combattant s'entraînait, et ce ne serait donc pas juste. Ouvrez une équipe pour voir son bilan sur les combats que nous connaissons.",
    all: 'Toutes les équipes de trois combattants ou plus',
  },
  team: {
    metaTitle: (team: string) => `${team}\u00a0: bilan UFC, combattants et combats`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team: string, names: readonly string[], more: boolean) =>
      `${team} à l'UFC\u00a0: victoires, défaites, combats et combattants selon notre Elo${withNames(names, more)}.`,
  },
};
