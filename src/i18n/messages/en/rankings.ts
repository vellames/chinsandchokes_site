/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings = {
  meta: {
    title: 'UFC rankings by Elo: pound for pound and every division',
    description:
      'Who is really the best? Our own UFC rankings, worked out from every result since 1993: pound for pound and all divisions.',
  },
  empty: { title: 'Rankings are on the way', text: 'The first lists land here soon.' },
  title: 'Rankings',
  intro: 'Nobody votes here. Our numbers come only from results: who beat whom, and how.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day: string) => `Fights through ${day}`,
  howEloWorks: 'How our Elo works',
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'On this page',
  poundForPound: {
    title: 'Pound for pound',
    text: 'The best fighters whatever they weigh. Men and women never meet, so each has a list.',
    /** The label of the two buttons that pick the list. */
    list: 'List',
    men: 'Men',
    women: 'Women',
    /** `name` is the list: "Men's pound for pound". */
    seeAll: (fighters: number, name: string) => `See all ${fighters}: ${name}`,
  },
  divisions: {
    men: "Men's divisions",
    women: "Women's divisions",
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top: number, day: string) =>
      `Top ${top} of each. Under each name is the place in the UFC's own ranking of ${day}, only as a reference.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'More rankings',
    leagues: { title: 'Beyond the UFC', note: 'The best of the PFL, KSW, Oktagon and Rizin.' },
    countries: { title: 'By country', note: 'Who has the best fighters, today and in history.' },
    teams: { title: 'By team', note: 'The best gyms right now, and who trains there.' },
    eras: {
      title: 'Who ruled each division',
      note: 'Our No. 1 at the end of every year, next to the title fights.',
    },
    timeMachine: {
      title: 'The ranking on any day',
      note: 'Pick a day since 1993 and see who was on top.',
    },
  },
  elo: {
    text: "Win and the number goes up. Beat someone strong and it goes up more. How you win counts too, and so does how long you've been away.",
    link: 'Read the full explanation',
  },
  list: {
    /** `name` is the list: "Lightweight", "Men's pound for pound". */
    metaTitle: (name: string) => `UFC ${name} rankings by Elo`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names: readonly string[], more: number) =>
      `Our own ranking, from results only: ${names.join(', ')} and ${more} more.`,
    all: 'All rankings',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters: number, day: string) =>
      `${fighters} fighters, ordered by our Elo. Fights through ${day}. <link>How it works</link>`,
    /** The label of the links to every other list. */
    lists: 'Rankings',
    official: (day: string) =>
      `The UFC ranking is the one the UFC published on ${day}. We show it as a reference; it doesn't change our numbers.`,
  },
};
