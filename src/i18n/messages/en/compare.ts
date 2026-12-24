/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare = {
  meta: {
    title: 'Compare two UFC fighters',
    description:
      'Pick any two fighters: who our Elo favors, the numbers side by side, and the opponents they share.',
  },
  title: 'Compare two fighters',
  intro:
    'See who our Elo favors, the numbers side by side, and what happened against the opponents they share.',
  same: "That's the same fighter twice. Pick someone else for one side.",
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name: string) => `Which “${name}”?`,
  none: (name: string) =>
    `No fighter matches “${name}”. Check the spelling, or try only the last name.`,
  /** Under a list of choices that was cut. */
  notListed: 'Not in the list? Type the full name.',
  topTwo: 'Our No. 1 against our No. 2',
  versus: (a: string, b: string) => `${a} vs. ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a: string, b: string, favored: boolean) =>
        `${a} vs. ${b}: ${favored ? 'who our Elo favors' : 'side by side'}`,
      description: (a: string, b: string) =>
        `${a} and ${b} side by side: Elo, record, reach, strikes, takedowns and the opponents they share.`,
    },
    /** The text that goes with a shared link. */
    share: (a: string, b: string, favored: boolean) =>
      `${a} vs. ${b}${favored ? ': who wins?' : ', side by side'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'On this page',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'Tale of the tape',
      /** Also the title of the section when they met once. */
      meetings: 'They already met',
      shared: 'Opponents in common',
      latest: 'Latest fights',
      careers: 'Elo over the years',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times: number) => `They already met ${times} times`,
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    gaps: {
      title: 'Where they differ most',
      text: 'The widest gaps between them, from the numbers below.',
    },
    shared: {
      title: (opponents: number) =>
        opponents === 1 ? 'One opponent in common' : `${opponents} opponents in common`,
      /** A column header: the opponent both fought. */
      against: 'Against',
    },
    careers: {
      title: 'Two careers in our Elo',
      text: 'Our Elo right after each fight.',
      /** The name of the chart, for screen readers. */
      chart: (a: string, b: string) => `Elo of ${a} and ${b} after each fight`,
    },
    chanceNote:
      'The chance comes only from our Elo: who beat whom, and how. It knows nothing about styles, injuries, age or short notice. In a test on fights since 2021, favorites we gave 60% to 70% won 66% of the time. It is not betting advice.',
  },
};
