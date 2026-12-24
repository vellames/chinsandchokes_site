/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Each fighter in our top ${top} of a division earns points: ${first} for No. 1, ${second} for No. 2, down to 1 for No. ${top}.`;

const through = (day: string | null) => (day ? ` Fights through ${day}.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `, with ${names.join(', ')}${more ? ' and more' : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups = {
  allRankings: 'All rankings',
  empty: {
    title: 'The table is on the way',
    text: 'It shows up here after the first ratings update.',
  },
  today: 'Today',
  /** After the number of a row. Must stay short. */
  points: 'points',
  /** A few names in a row. */
  names: (names: readonly string[]) => names.join(', '),
  countries: {
    meta: {
      title: 'UFC rankings by country: today and all time',
      description:
        'Which country has the best UFC fighters? Every country ranked by our Elo, today and in UFC history.',
    },
    title: 'Rankings by country',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `Which country has the best UFC fighters, today and in history. Open one to see its fighters.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count: number, top: number, name: string, rank: number, division: string) =>
      `${count} in the top ${top}. Best: ${name}, No. ${rank} at ${division}`,
    ever: {
      title: 'All time',
      text: (men: number, women: number) =>
        `How many of the ${men} best men and ${women} best women in UFC history each country has, by the highest Elo they reached.`,
      /** After the number of a row. Must stay short. */
      unit: 'of the best',
    },
    note: "England, Scotland, Wales and Northern Ireland count as the United Kingdom, because our data doesn't always tell them apart. The country is the one each fighter is listed under today.",
    all: 'Every country',
  },
  country: {
    metaTitle: (country: string) => `${country}: best UFC fighters, today and all time`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country: string, names: readonly string[], more: boolean) =>
      `The UFC fighters of ${country} by our Elo, today and in history${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'MMA teams ranked by their UFC fighters',
      description:
        'Which gym has the best UFC fighters right now? Every team ranked by our Elo, with a page for each one.',
    },
    title: 'Rankings by team',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `Which gym has the best UFC fighters right now. Open one to see who trains there.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top: number, first: number, second: number, least: number) =>
      `${earns(top, first, second)} A team needs at least ${least} of them to be here.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count: number, top: number, names: readonly string[], more: number) =>
      `${count} in the top ${top}: ${names.join(', ')}${more > 0 ? ` and ${more} more` : ''}`,
    noAllTime:
      "There's no all-time table: for many old fights we don't know where the fighter trained, so it wouldn't be fair. Open a team to see its record in the fights we know.",
    all: 'Every team with three or more fighters',
  },
  team: {
    metaTitle: (team: string) => `${team}: UFC record, fighters and fights`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team: string, names: readonly string[], more: boolean) =>
      `How ${team} does in the UFC: wins, losses, fights and fighters by our Elo${withNames(names, more)}.`,
  },
};
