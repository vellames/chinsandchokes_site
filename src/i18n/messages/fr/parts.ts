import type { Messages } from '..';

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName: string) => `${siteName} — accueil`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: 'Vidéo',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name: string) => `Dessin\u00a0: ${name}`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: 'V', label: 'Victoire' },
    loss: { letter: 'D', label: 'Défaite' },
    draw: { letter: 'N', label: 'Nul' },
    no_contest: { letter: 'NC', label: 'No contest' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count: number) => `${count} derniers`,
    /** The same list for a screen reader. */
    label: (count: number) => `Les ${count} derniers combats, du plus récent au plus ancien`,
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent: string) => `Victoire contre ${opponent}`,
      loss: (opponent: string) => `Défaite contre ${opponent}`,
      draw: (opponent: string) => `Nul contre ${opponent}`,
      no_contest: (opponent: string) => `No contest contre ${opponent}`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes: number) => `${minutes} min de lecture`,
  },
  pagination: {
    label: 'Pagination',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: 'Plus récents',
    older: 'Plus anciens',
    pageOf: (page: number, pageCount: number) => `Page ${page} sur ${pageCount}`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'Sur cette page',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: 'Trouver un combattant',
    submit: 'Rechercher',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: 'Chargement',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name: string) => `Chances pour ${name}, selon notre Elo`,
    chanceValue: (percent: number) => `${percent}\u00a0%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'Ce que compte le résultat',
    weightValue: (weight: number) => `${weight} sur 100`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before: number, after: number) =>
      `<before>${before}</before><word> à </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: 'En pointillé\u00a0: plus de deux ans sans combat qui compte pour notre Elo.',
  },
  fightTeams: {
    unknown: "Nous ne connaissons pas l'équipe à l'époque",
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams: readonly { name: string; move: 'joined' | 'left' | null }[]) =>
      `Entraînement chez ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? ` (${move === 'joined' ? 'arrivée' : 'départ'} cette année-là)` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count: number) =>
      count < 2
        ? "Dessin réalisé avec une IA à partir d'une photo."
        : 'Dessins réalisés avec une IA à partir de photos.',
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division: string, from: number, to: number, titles: boolean) =>
      `${division}, de ${from} à ${to}\u00a0: notre n°\u00a01 de chaque année, avec les ères signalées${
        titles ? ', et si la même personne avait remporté le dernier combat pour le titre' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years: number) =>
        `Une ère\u00a0: notre n°\u00a01 pendant ${years} ans de suite ou plus`,
      other: 'Notre n°\u00a01 pendant 1 ou 2 ans',
      sameTitle: 'La même personne avait remporté le dernier combat pour le titre',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: "Quelqu'un d'autre l'avait remporté",
      noTitle: 'Pas encore de combat pour le titre',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: 'Récents',
    sections: 'Rubriques des actus',
    stories: 'Articles',
    empty: {
      title: 'Rien ici pour le moment',
      text: 'Les nouveaux articles arrivent ici dès leur publication.',
    },
  },
};
