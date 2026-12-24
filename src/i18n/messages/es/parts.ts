import type { Messages } from '..';

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName) => `${siteName} — inicio`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: 'Video',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name) => `Dibujo de ${name}`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: 'V', label: 'Victoria' },
    loss: { letter: 'D', label: 'Derrota' },
    draw: { letter: 'E', label: 'Empate' },
    no_contest: { letter: 'NC', label: 'Sin resultado' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count) => (count === 1 ? 'Última' : `Últimas ${count}`),
    /** The same list for a screen reader. */
    label: (count) =>
      count === 1 ? 'Última pelea' : `Últimas ${count} peleas, de la más reciente a la más antigua`,
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent) => `Victoria sobre ${opponent}`,
      loss: (opponent) => `Derrota ante ${opponent}`,
      draw: (opponent) => `Empate con ${opponent}`,
      no_contest: (opponent) => `Sin resultado ante ${opponent}`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes) => `${minutes} min de lectura`,
  },
  pagination: {
    label: 'Paginación',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: 'Más recientes',
    older: 'Más antiguas',
    pageOf: (page, pageCount) => `Página ${page} de ${pageCount}`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'En esta página',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: 'Buscar peleador',
    submit: 'Buscar',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: 'Cargando',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name) => `Probabilidad de ${name}, según nuestro Elo`,
    chanceValue: (percent) => `${percent}%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'Cuánto cuenta el resultado',
    weightValue: (weight) => `${weight} de 100`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before, after) => `<before>${before}</before><word> a </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: 'Línea punteada: más de dos años sin una pelea que cuente para nuestro Elo.',
  },
  fightTeams: {
    unknown: 'No sabemos el equipo de ese momento',
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams) =>
      `Entrenaba en ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? ` (${move === 'joined' ? 'llegó' : 'se fue'} ese año)` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count) =>
      count === 1
        ? 'Dibujo hecho con IA a partir de una foto.'
        : 'Dibujos hechos con IA a partir de fotos.',
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division, from, to, titles) =>
      `${division}, de ${from} a ${to}: nuestro N.º 1 de cada año, con las eras marcadas${
        titles ? ', y si ese mismo nombre había ganado la última pelea por el título' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years) => `Una era: nuestro N.º 1 durante ${years} años seguidos o más`,
      other: 'Nuestro N.º 1 durante 1 o 2 años',
      sameTitle: 'El mismo nombre había ganado la última pelea por el título',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: 'La había ganado alguien más',
      noTitle: 'Aún sin pelea por el título',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: 'Lo último',
    sections: 'Secciones de noticias',
    stories: 'Notas',
    empty: {
      title: 'Aún no hay nada aquí',
      text: 'Las notas nuevas llegan aquí apenas se publican.',
    },
  },
};
