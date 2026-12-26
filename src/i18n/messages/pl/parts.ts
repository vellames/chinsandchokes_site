import { plural } from '@/core/format';
import type { Messages } from '..';

/** "3 lata", "5 lat", "1 rok". */
const years = (n: number) =>
  `${n} ${plural('pl', n, { one: 'rok', few: 'lata', many: 'lat', other: 'lat' })}`;

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName) => `${siteName} — strona główna`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: 'Wideo',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name) => `Rysunek: ${name}`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: 'W', label: 'Wygrana' },
    loss: { letter: 'P', label: 'Porażka' },
    draw: { letter: 'R', label: 'Remis' },
    no_contest: { letter: 'NC', label: 'Walka uznana za nieodbytą' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count) => `Ostatnie ${count}`,
    /** The same list for a screen reader. */
    label: (count) => `Ostatnie walki (${count}), od najnowszej`,
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent) => `Wygrana, rywal: ${opponent}`,
      loss: (opponent) => `Porażka, rywal: ${opponent}`,
      draw: (opponent) => `Remis, rywal: ${opponent}`,
      no_contest: (opponent) => `Walka uznana za nieodbytą, rywal: ${opponent}`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes) => `${minutes} min czytania`,
  },
  pagination: {
    label: 'Stronicowanie',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: 'Nowsze',
    older: 'Starsze',
    pageOf: (page, pageCount) => `Strona ${page} z ${pageCount}`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'Na tej stronie',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: 'Znajdź zawodnika',
    submit: 'Szukaj',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: 'Wczytywanie',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name) => `Szansa według naszego Elo: ${name}`,
    chanceValue: (percent) => `${percent}%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'Ile liczy się ten wynik',
    weightValue: (weight) => `${weight} na 100`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before, after) => `<before>${before}</before><word> → </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: 'Linia przerywana: ponad dwa lata bez walki, która liczy się w naszym Elo.',
  },
  fightTeams: {
    unknown: 'Nie znamy klubu z tamtego czasu',
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams) =>
      `Klub w tamtym czasie: ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? ` (${move === 'joined' ? 'przyjście' : 'odejście'} w tym samym roku)` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count) =>
      count === 1
        ? 'Rysunek wykonany przy pomocy AI na podstawie zdjęcia.'
        : 'Rysunki wykonane przy pomocy AI na podstawie zdjęć.',
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division, from, to, titles) =>
      `${division}, ${from}–${to}: nasz nr 1 w każdym roku, z zaznaczonymi erami${
        titles ? ', oraz to, czy ta sama osoba miała na koncie ostatnią wygraną w walce o pas' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (count) => `Era: nasz nr 1 przez ${years(count)} z rzędu lub dłużej`,
      other: 'Nasz nr 1 przez 1 rok lub 2 lata',
      sameTitle: 'Ta sama osoba miała na koncie ostatnią wygraną w walce o pas',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: 'Miał ją na koncie ktoś inny',
      noTitle: 'Jeszcze bez walki o pas',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: 'Najnowsze',
    sections: 'Działy wiadomości',
    stories: 'Artykuły',
    empty: {
      title: 'Na razie nic tu nie ma',
      text: 'Nowe artykuły pojawiają się tu zaraz po publikacji.',
    },
  },
};
