import type { Messages } from '..';

const points = (n: number) => `${n} ${n < 2 ? 'point' : 'points'}`;
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "des poids légers"; a list that isn't a weight class reads "en catchweight". */
const ofDivision = (division: string) =>
  /^poids /i.test(division) ? `des ${lower(division)}` : `en ${lower(division)}`;
/** "sur les poids légers". */
const overDivision = (division: string) =>
  /^poids /i.test(division) ? `sur les ${lower(division)}` : `en ${lower(division)}`;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: "Les ères de l'UFC selon l'Elo\u00a0: qui a régné sur chaque catégorie, année par année",
    description:
      "Le n°\u00a01 de notre Elo à la fin de chaque année, à côté du vainqueur du dernier combat pour le titre. Voyez qui est resté le plus longtemps au sommet dans chaque catégorie de l'UFC.",
  },
  kicker: 'Ères · le n°\u00a01 de notre Elo, année par année',
  title: 'Qui a régné sur chaque catégorie\u00a0?',
  legend: {
    no1: {
      term: 'Notre n°\u00a01',
      text: "L'Elo le plus haut de la catégorie à la fin de l'année, parmi ceux qui ont combattu dans les 18 mois précédents.",
    },
    era: {
      term: 'Une ère',
      text: (years: number) =>
        `Le même n°\u00a01 pendant ${years} ans de suite ou plus. En vert lime sur la frise.`,
    },
    none: {
      term: "Pas d'ère",
      text: (years: number) =>
        `Les années où la place de n°\u00a01 a changé de mains avant que quelqu'un la garde ${years} ans. En gris sur la frise.`,
    },
  },
  empty: 'Les ères apparaîtront ici après la première mise à jour des Elo.',
  men: 'Hommes',
  women: 'Femmes',
  /** Column headers of the list of divisions. */
  columns: { division: 'Catégorie', now: 'Notre n°\u00a01 actuel', longest: 'Plus longue ère' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year: number) => `Dernière année avec des combats\u00a0: ${year}`,
    fresh: (year: number) => `Depuis ${year} seulement`,
    streak: (years: number, since: number) => `${years} ans de suite, depuis ${since}`,
  },
  longest: (years: number, from: number, to: number) => `${years} ans, de ${from} à ${to}`,
  noEra: {
    title: "Pas encore d'ère",
    text: (years: number) => `Personne n'a tenu ${years} ans`,
  },
  note: "Une frise commence la première année où la catégorie a des combats dans nos données. Choisissez une catégorie pour voir chaque année, l'Elo du n°\u00a01 et le vainqueur du dernier combat pour le titre.",
  division: {
    /** `division` is the weight class: "Lightweight". */
    metaTitle: (division: string) =>
      `Les ères UFC ${ofDivision(division)}\u00a0: le n°\u00a01 de notre Elo, année par année`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 years in a row, 2018 to 2020"). */
    metaDescription: (division: string, longest: { name: string; reign: string } | null) =>
      `Qui a mené la catégorie ${ofDivision(division)} à la fin de chaque année, à côté du vainqueur du dernier combat pour le titre.${longest ? ` Le plus long passage au sommet\u00a0: ${longest.name}, ${longest.reign}.` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division: string) => `<eras>Ères</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: 'Catégorie',
    title: (division: string) => `Qui a régné ${overDivision(division)}\u00a0?`,
    /** The label of the list of eras, for screen readers. */
    eras: 'Les ères',
    /** The years of an era. Must stay short. */
    span: (from: number, to: number) => `${from} à ${to}`,
    asNo1: (years: number) => `${years} ans comme notre n°\u00a01`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo: number, lead: number | null) =>
      `Meilleur Elo de fin d'année\u00a0: ${elo}${lead === null ? '' : ` · plus grande avance\u00a0: ${points(lead)}`}`,
    line: {
      title: "Toute l'histoire sur une ligne",
      text: "Un carré par année. La ligne du haut, c'est notre n°\u00a01. La ligne du bas dit si ce même nom avait aussi remporté le dernier combat pour le titre de la catégorie.",
    },
    reigns: {
      title: 'Tous les n°\u00a01, du plus récent au plus ancien',
      text: "Une ligne par combattant au lieu d'une par année. Ouvrez une ligne pour voir chaque année.",
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed: number, compared: number) => `${agreed} sur ${compared}`,
        text: 'années avec un combat pour le titre enregistré où notre n°\u00a01 avait aussi remporté le dernier.',
      },
      lead: {
        figure: points,
        text: (first: string, second: string, year: number) =>
          `la plus grande avance sur notre n°\u00a02\u00a0: ${first} devant ${second}, ${year}.`,
      },
      names: {
        figure: (fighters: number) => `${fighters} ${fighters < 2 ? 'nom' : 'noms'}`,
        text: (year: number | undefined) =>
          `à avoir fini une année comme notre n°\u00a01 depuis ${year ?? ''}.`,
      },
    },
    notes: {
      no1: "<strong>Notre n°\u00a01.</strong> L'Elo le plus haut juste après le dernier combat de chacun, parmi ceux dont le dernier combat a eu lieu dans cette catégorie et pas plus de 18 mois avant la fin de l'année. Celui qui a gagné le dernier combat pour le titre de la catégorie y reste, même après un combat dans une autre.",
      /** `<link>` goes to the page that explains our Elo. */
      title:
        "<strong>Dernier combat pour le titre.</strong> La personne qui a gagné le combat pour le titre le plus récent de la catégorie, titres intérimaires compris. Nous ne suivons pas les ceintures laissées vacantes ou retirées\u00a0: ce nom peut donc être celui de quelqu'un qui était déjà passé à autre chose. <link>Comment marche notre Elo</link>",
    },
  },
};
