const count = (n: number) => n.toLocaleString('en-US');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers = {
  meta: {
    title: 'The UFC in numbers: how fights end, and our Elo checked',
    description:
      'How UFC fights end in each division and each year, and how often the fighter our Elo favored really won.',
  },
  title: 'The UFC in numbers',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights: number, since: string | null) =>
    `How fights end, and how often the fighter our Elo favored really won.${since ? ` From ${count(fights)} fights since ${since}.` : ''}`,
  empty: 'The numbers show up here after the first import of fights.',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part: number) => `${(100 * part).toFixed(1)}%`,
  elo: {
    title: 'Does our Elo get it right?',
    text: 'Before each fight, our Elo gives the higher number a chance of winning. If it says 60%, that fighter should win about 6 fights in 10. This is what happened.',
    /** `share` is a percentage already written out: "64.2%". */
    favored: (share: string, fights: number) =>
      `The fighter it favored won ${share} of ${count(fights)} fights.`,
    /** Column headers. */
    columns: {
      chance: 'Chance it gave',
      fights: 'Fights',
      said: 'It said',
      won: 'Favorite won',
    },
    /** A range of chances, in percent. */
    band: (from: number, to: number) => (to === 100 ? `${from}% or more` : `${from}% to ${to}%`),
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights: number) =>
      `Only fights with a winner where both fighters had more than ${nights} rated nights behind them: before that, a number says little. Each chance uses only what had happened by that night. With few fights in a row, a few points of difference are luck. It says who our Elo favors, not who will win, and it's no betting advice. <link>How our Elo works</link>`,
  },
  divisions: {
    title: 'How fights end in each division',
    text: 'Among the men, the heavier the division, the more fights end by knockout. Judges means a decision or a draw. The few that are left ended by disqualification.',
    /** Column header. */
    name: 'Division',
  },
  years: {
    title: 'How fights end, year by year',
    text: 'The early years had few fights and no judges at first, so their numbers jump around.',
    /** Column header. */
    name: 'Year',
  },
};
