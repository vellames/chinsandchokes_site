import { plural } from '@/core/format';
import type { Messages } from '..';

/** "Silvas", but "Jones": a genitive adds nothing after s, x or z. */
const of = (name: string) => (/[sxz]$/i.test(name) ? name : `${name}s`);

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName) => `${siteName} — startsidan`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: 'Video',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name) => `Teckning av ${name}`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: 'V', label: 'Vinst' },
    loss: { letter: 'F', label: 'Förlust' },
    draw: { letter: 'O', label: 'Oavgjort' },
    no_contest: { letter: 'NC', label: 'No contest' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count) => `Senaste ${count}`,
    /** The same list for a screen reader. */
    label: (count) =>
      plural('sv', count, {
        one: 'Senaste matchen',
        other: `Senaste ${count} matcherna, senaste först`,
      }),
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent) => `Vinst mot ${opponent}`,
      loss: (opponent) => `Förlust mot ${opponent}`,
      draw: (opponent) => `Oavgjort mot ${opponent}`,
      no_contest: (opponent) => `No contest mot ${opponent}`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes) => `${minutes} min läsning`,
  },
  pagination: {
    label: 'Sidnavigering',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: 'Nyare',
    older: 'Äldre',
    pageOf: (page, pageCount) => `Sida ${page} av ${pageCount}`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'På den här sidan',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: 'Hitta en fighter',
    submit: 'Sök',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: 'Laddar',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name) => `${of(name)} chans, enligt vår Elo`,
    chanceValue: (percent) => `${percent}\u00a0%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'Vad resultatet räknas som',
    weightValue: (weight) => `${weight} av 100`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before, after) =>
      `<before>${before}</before><word> till </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: 'Streckat: mer än två år utan en match som räknas i vår Elo.',
  },
  fightTeams: {
    unknown: 'Vi vet inte vilket team det var då',
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams) =>
      `Tränade på ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? ` (${move === 'joined' ? 'kom dit' : 'lämnade'} det året)` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count) =>
      plural('sv', count, {
        one: 'Teckning gjord med AI utifrån ett foto.',
        other: 'Teckningar gjorda med AI utifrån foton.',
      }),
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division, from, to, titles) =>
      `${division}, ${from} till ${to}: vår etta varje år, med erorna markerade${
        titles ? ', och om samma fighter hade vunnit den senaste titelmatchen' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years) => `En era: vår etta ${years} år i rad eller mer`,
      other: 'Vår etta i 1 eller 2 år',
      sameTitle: 'Samma fighter hade vunnit den senaste titelmatchen',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: 'Någon annan hade gjort det',
      noTitle: 'Ingen titelmatch än',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: 'Senaste',
    sections: 'Nyhetsavdelningar',
    stories: 'Artiklar',
    empty: {
      title: 'Inget här än',
      text: 'Nya artiklar landar här så fort de publiceras.',
    },
  },
};
