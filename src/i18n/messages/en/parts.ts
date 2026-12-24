/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName: string) => `${siteName} — home`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: 'Video',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name: string) => `Drawing of ${name}`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: 'W', label: 'Win' },
    loss: { letter: 'L', label: 'Loss' },
    draw: { letter: 'D', label: 'Draw' },
    no_contest: { letter: 'NC', label: 'No contest' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count: number) => `Last ${count}`,
    /** The same list for a screen reader. */
    label: (count: number) => `Last ${count} fights, newest first`,
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent: string) => `Win over ${opponent}`,
      loss: (opponent: string) => `Loss to ${opponent}`,
      draw: (opponent: string) => `Draw with ${opponent}`,
      no_contest: (opponent: string) => `No contest with ${opponent}`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes: number) => `${minutes} min read`,
  },
  pagination: {
    label: 'Pagination',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: 'Newer',
    older: 'Older',
    pageOf: (page: number, pageCount: number) => `Page ${page} of ${pageCount}`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'On this page',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: 'Find a fighter',
    submit: 'Search',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: 'Loading',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name: string) => `${name}’s chance, by our Elo`,
    chanceValue: (percent: number) => `${percent}%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'What the result counts for',
    weightValue: (weight: number) => `${weight} of 100`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before: number, after: number) =>
      `<before>${before}</before><word> to </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: 'Dashed: more than two years without a fight that counts for our Elo.',
  },
  fightTeams: {
    unknown: "We don't know the team at the time",
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams: readonly { name: string; move: 'joined' | 'left' | null }[]) =>
      `Trained at ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? ` (${move} that year)` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count: number): string =>
      count === 1 ? 'Drawing made with AI from a photo.' : 'Drawings made with AI from photos.',
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division: string, from: number, to: number, titles: boolean) =>
      `${division}, ${from} to ${to}: our No. 1 of each year, with the eras marked${
        titles ? ', and whether the same fighter had won the last title fight' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years: number) => `An era: our No. 1 for ${years} years or more in a row`,
      other: 'Our No. 1 for 1 or 2 years',
      sameTitle: 'The same fighter had won the last title fight',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: 'Someone else had',
      noTitle: 'No title fight yet',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: 'Latest',
    sections: 'News sections',
    stories: 'Stories',
    empty: {
      title: 'Nothing here yet',
      text: 'New stories land here as soon as they are published.',
    },
  },
};
