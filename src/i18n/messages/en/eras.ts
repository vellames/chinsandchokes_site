const points = (n: number) => `${n} ${n === 1 ? 'point' : 'points'}`;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras = {
  meta: {
    title: 'UFC eras by Elo: who ruled each division, year by year',
    description:
      'The No. 1 of our Elo at the end of every year, next to who had won the last title fight. See who stayed on top the longest in each UFC division.',
  },
  kicker: 'Eras · our Elo No. 1, year by year',
  title: 'Who ruled each division?',
  legend: {
    no1: {
      term: 'Our No. 1',
      text: 'The highest Elo in the division at the end of the year, among those who fought in the 18 months before.',
    },
    era: {
      term: 'An era',
      text: (years: number) =>
        `The same No. 1 for ${years} years in a row or more. Lime on the timeline.`,
    },
    none: {
      term: 'No era',
      text: (years: number) =>
        `Years when the No. 1 changed hands before anyone held it for ${years}. Grey on the timeline.`,
    },
  },
  empty: 'The eras show up here after the first ratings update.',
  men: 'Men',
  women: 'Women',
  /** Column headers of the list of divisions. */
  columns: { division: 'Division', now: 'Our No. 1 now', longest: 'Longest era' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year: number) => `Last year with fights: ${year}`,
    fresh: (year: number) => `New in ${year}`,
    streak: (years: number, since: number) => `${years} years in a row, since ${since}`,
  },
  longest: (years: number, from: number, to: number) => `${years} years, ${from} to ${to}`,
  noEra: {
    title: 'No era yet',
    text: (years: number) => `Nobody has held it for ${years} years`,
  },
  note: 'A timeline starts in the first year the division had fights in our data. Pick a division to see each year, the Elo of the No. 1 and who had won the last title fight.',
  division: {
    /** `division` is the weight class: "Lightweight". */
    metaTitle: (division: string) => `UFC ${division} eras: our Elo No. 1 year by year`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 years in a row, 2018 to 2020"). */
    metaDescription: (division: string, longest: { name: string; reign: string } | null) =>
      `Who led the ${division.toLowerCase()} division at the end of every year, next to who had won the last title fight.${longest ? ` ${longest.name} stayed on top the longest: ${longest.reign}.` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division: string) => `<eras>Eras</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: 'Division',
    title: (division: string) => `Who ruled ${division.toLowerCase()}?`,
    /** The label of the list of eras, for screen readers. */
    eras: 'The eras',
    /** The years of an era. Must stay short. */
    span: (from: number, to: number) => `${from} to ${to}`,
    asNo1: (years: number) => `${years} years as our No. 1`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo: number, lead: number | null) =>
      `Best year-end Elo ${elo}${lead === null ? '' : ` · widest lead ${points(lead)}`}`,
    line: {
      title: 'The whole story on one line',
      text: "One square per year. The top row is our No. 1. The bottom row says whether that same fighter had also won the division's last title fight.",
    },
    reigns: {
      title: 'Every No. 1, newest first',
      text: 'One line per fighter instead of one per year. Open a line to see each year.',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed: number, compared: number) => `${agreed} of ${compared}`,
        text: 'years with a title fight on record where our No. 1 had also won the last one.',
      },
      lead: {
        figure: points,
        text: (first: string, second: string, year: number) =>
          `the widest lead over our No. 2: ${first} over ${second}, ${year}.`,
      },
      names: {
        figure: (fighters: number) => `${fighters} ${fighters === 1 ? 'fighter' : 'fighters'}`,
        text: (year: number | undefined) => `have ended a year as our No. 1 since ${year ?? ''}.`,
      },
    },
    notes: {
      no1: "<strong>Our No. 1.</strong> The highest Elo right after each fighter's last fight, among those whose last fight was in this division and no more than 18 months before the end of the year. Whoever won the division's most recent title fight stays in it, even after a fight in another division.",
      /** `<link>` goes to the page that explains our Elo. */
      title:
        "<strong>Last title fight.</strong> Whoever won the division's most recent title fight, interim titles included. We don't track belts that were vacated or taken away, so that name can be someone who had already moved on. <link>How our Elo works</link>",
    },
  },
};
