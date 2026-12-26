import { plural } from '@/core/format';
import type { Messages } from '..';

/** A fighter joined or left a gym in the year of the fight. */
const MOVES = {
  joined: 'in dem Jahr dazugekommen',
  left: 'in dem Jahr gegangen',
} as const;

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName) => `${siteName} — Startseite`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: 'Video',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name) => `Zeichnung von ${name}`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: 'S', label: 'Sieg' },
    loss: { letter: 'N', label: 'Niederlage' },
    draw: { letter: 'U', label: 'Unentschieden' },
    no_contest: { letter: 'NC', label: 'No Contest' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count) => `Letzte ${count}`,
    /** The same list for a screen reader. */
    label: (count) =>
      plural('de', count, {
        one: 'Der letzte Kampf',
        other: `Die letzten ${count} Kämpfe, die neuesten zuerst`,
      }),
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent) => `Sieg gegen ${opponent}`,
      loss: (opponent) => `Niederlage gegen ${opponent}`,
      draw: (opponent) => `Unentschieden gegen ${opponent}`,
      no_contest: (opponent) => `No Contest gegen ${opponent}`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes) => `${minutes} Min. Lesezeit`,
  },
  pagination: {
    label: 'Seitennavigation',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: 'Neuere',
    older: 'Ältere',
    pageOf: (page, pageCount) => `Seite ${page} von ${pageCount}`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'Auf dieser Seite',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: 'Kämpfer suchen',
    submit: 'Suchen',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: 'Wird geladen',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name) => `Chance für ${name}, laut unserem Elo`,
    chanceValue: (percent) => `${percent}\u00a0%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'Wie viel das Ergebnis zählt',
    weightValue: (weight) => `${weight} von 100`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before, after) =>
      `<before>${before}</before><word> auf </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: 'Gestrichelt: mehr als zwei Jahre ohne einen Kampf, der für unser Elo zählt.',
  },
  fightTeams: {
    unknown: 'Das Team von damals kennen wir nicht',
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams) =>
      `Training bei ${teams
        .map(
          ({ name, move }, i) => `<team${i}>${name}</team${i}>${move ? ` (${MOVES[move]})` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count) =>
      count === 1
        ? 'Zeichnung, mit KI aus einem Foto erstellt.'
        : 'Zeichnungen, mit KI aus Fotos erstellt.',
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division, from, to, titles) =>
      `${division}, ${from} bis ${to}: unsere Nr.\u00a01 jedes Jahres, mit den markierten Ären${
        titles ? ', und ob derselbe Name den letzten Titelkampf gewonnen hatte' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years) => `Eine Ära: unsere Nr.\u00a01 für ${years} Jahre in Folge oder länger`,
      other: 'Unsere Nr.\u00a01 für 1 oder 2 Jahre',
      sameTitle: 'Derselbe Name hatte den letzten Titelkampf gewonnen',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: 'Jemand anderes hatte ihn gewonnen',
      noTitle: 'Noch kein Titelkampf',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: 'Neueste',
    sections: 'News-Rubriken',
    stories: 'Artikel',
    empty: {
      title: 'Hier gibt es noch nichts',
      text: 'Neue Artikel erscheinen hier, sobald sie veröffentlicht sind.',
    },
  },
};
