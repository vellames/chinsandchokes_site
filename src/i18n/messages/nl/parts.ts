import { plural } from '@/core/format';
import type { Messages } from '..';

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName: string) => `${siteName} — startpagina`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: 'Video',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name: string) => `Tekening van ${name}`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: 'W', label: 'Winst' },
    loss: { letter: 'V', label: 'Verlies' },
    draw: { letter: 'G', label: 'Gelijkspel' },
    no_contest: { letter: 'NC', label: 'No contest' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count: number) => `Laatste ${count}`,
    /** The same list for a screen reader. */
    label: (count: number) =>
      plural('nl', count, {
        one: 'Laatste gevecht',
        other: `Laatste ${count} gevechten, de nieuwste eerst`,
      }),
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent: string) => `Winst tegen ${opponent}`,
      loss: (opponent: string) => `Verlies tegen ${opponent}`,
      draw: (opponent: string) => `Gelijkspel tegen ${opponent}`,
      no_contest: (opponent: string) => `No contest tegen ${opponent}`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes: number) => `${minutes} min lezen`,
  },
  pagination: {
    label: 'Paginering',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: 'Nieuwer',
    older: 'Ouder',
    pageOf: (page: number, pageCount: number) => `Pagina ${page} van ${pageCount}`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'Op deze pagina',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: 'Zoek een vechter',
    submit: 'Zoeken',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: 'Laden',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name: string) => `Kans voor ${name}, volgens onze Elo`,
    chanceValue: (percent: number) => `${percent}%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'Hoe zwaar het resultaat telt',
    weightValue: (weight: number) => `${weight} van 100`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before: number, after: number) =>
      `<before>${before}</before><word> naar </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: 'Gestreept: meer dan twee jaar zonder een gevecht dat meetelt voor onze Elo.',
  },
  fightTeams: {
    unknown: 'We kennen het team van toen niet',
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams: readonly { name: string; move: 'joined' | 'left' | null }[]) =>
      `Trainde bij ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? ` (${move === 'joined' ? 'kwam erbij' : 'vertrok'} dat jaar)` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count: number): string =>
      plural('nl', count, {
        one: 'Tekening gemaakt met AI op basis van een foto.',
        other: 'Tekeningen gemaakt met AI op basis van foto’s.',
      }),
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division: string, from: number, to: number, titles: boolean) =>
      `${division}, ${from} tot ${to}: onze nr. 1 van elk jaar, met de tijdperken gemarkeerd${
        titles ? ', en of dezelfde vechter het laatste titelgevecht had gewonnen' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years: number) => `Een tijdperk: onze nr. 1 gedurende ${years} jaar op rij of langer`,
      other: 'Onze nr. 1 gedurende 1 of 2 jaar',
      sameTitle: 'Dezelfde vechter had het laatste titelgevecht gewonnen',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: 'Iemand anders had dat gewonnen',
      noTitle: 'Nog geen titelgevecht',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: 'Nieuwste',
    sections: 'Nieuwsrubrieken',
    stories: 'Artikelen',
    empty: {
      title: 'Hier staat nog niets',
      text: 'Nieuwe artikelen verschijnen hier zodra ze zijn gepubliceerd.',
    },
  },
};
