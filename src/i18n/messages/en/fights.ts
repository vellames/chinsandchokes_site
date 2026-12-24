/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights = {
  meta: {
    title: (since: string | undefined) =>
      since ? `UFC fights since ${since}, round by round` : 'UFC fights, round by round',
    description: (since: string | undefined) =>
      `Results, official scorecards and our AI judge for every UFC fight${since ? ` since ${since}` : ''}. Find the round that decided it.`,
  },
  title: (since: string) => `Every UFC fight since ${since}, round by round`,
  intro:
    'See the official scorecards next to our AI judge, and find the round that decided the fight.',
  empty: {
    title: 'Fight breakdowns are on the way',
    text: 'The first cards land here soon.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner: number, decisions: number) =>
      `${sameWinner.toLocaleString('en-US')} of ${decisions.toLocaleString('en-US')}`,
    text: 'decisions where our AI judge picked the same winner as the official judges.',
    /** `day` is the day of the latest event. */
    note: (day: string) =>
      `UFC events through ${day}. It had already seen most of these scorecards when we built it.`,
  },
  disagreements: {
    title: 'Where it saw a different winner',
    /** `<b>` wraps the result from the domain: "Strickland, split decision". */
    official: (result: string) => `Official: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card: string | null) => `Our AI judge: <b>${card ?? ''}</b>`,
  },
  eventDay: (event: string, day: string) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: 'Browse fights',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total: number, name: string | null) =>
      `${total.toLocaleString('en-US')} ${total === 1 ? 'fight' : 'fights'}${name ? ` for “${name}”` : ''}`,
    search: 'Find a fighter',
    submit: 'Search',
    filter: 'Filter fights',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: 'All fights',
      decisions: 'Went to the judges',
      finishes: 'Finishes',
      disagreed: 'AI judge disagreed',
    },
    /** `<link>` starts the search over. */
    none: (since: string) =>
      `No UFC fight since ${since} matches. Check the spelling, or <link>start over</link>.`,
  },
  events: {
    title: (year: string) => `${year} events`,
    earlier: 'Earlier years',
  },
  year: {
    meta: {
      title: (year: string) => `UFC events in ${year}: results and scorecards`,
      description: (events: number, year: string) =>
        `All ${events} UFC, Contender Series and Road to UFC events we cover from ${year}, with results, official scorecards and our AI judge.`,
    },
    /** The link back to `/fights`. */
    back: 'All fights',
    title: (year: string) => `Events in ${year}`,
    other: 'Other years',
  },
  event: {
    meta: {
      title: (event: string) => `${event} scorecards, round by round`,
      description: (fightCount: number, event: string, day: string) =>
        `All ${fightCount} fights from ${event} (${day}): results, official scorecards and our AI judge.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day: string, place: string) =>
      `<link>All fights</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland and Yan vs. O'Malley". */
    disagreed: (matchups: string) => `Our AI judge saw a different winner in ${matchups}.`,
  },
};
