/** The page of one fighter. */
export const fighter = {
  meta: {
    title: (name: string) => `${name}: record, stats and every fight`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name: string, record: string | null, fights: number) =>
      `${name}${record ? ` is ${record} as a professional` : ''}. ${fights} ${fights === 1 ? 'fight' : 'fights'} round by round, with the official scorecards and our AI judge.`,
  },
  /** The main button. */
  compare: 'Compare with another fighter',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'Elo over the years',
    numbers: 'Stats',
    teams: 'Teams',
  },
  /** A chip and the title of its section. */
  everyFight: 'Every fight',
  /** A chip and the title of its section. */
  keepExploring: 'Keep exploring',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: 'What each night was worth in our Elo. Open “Why” to see where the points came from. “Before the next” is how the number moved between fights: when a past opponent wins, the fight with them counts for more, and when they lose, for less.',
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      'Fights in other promotions are here too. They count in our Elo at 41% of the weight of a UFC fight, and they show up in “Before the next” and in the number a newcomer arrives with.',
    older: (fights: number) => `Show ${fights} older fights`,
    note: "The points and the Elo after use only what had happened by that night. Results on the same night count too, so once in a while a win costs a few points. No contests and disqualifications don't count. Old tournaments had several fights a night: the change for the whole night is on the last one.",
  },
  stories: (name: string) => `Stories about ${name}`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name: string, rival: string) => `${name} vs. ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival: string, rank: number) =>
        `Who our Elo favors today. ${rival} is our No. ${rank}.`,
    },
    ranking: {
      title: (division: string) => `${division} ranking`,
      note: (fighters: number) => `All ${fighters} fighters, by our Elo.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division: string) => `${division} eras`,
      note: 'Our No. 1 at the end of every year, next to the title fights.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place: number) => `No. ${place} on the highest Elo ever`,
      note: 'See the best numbers and the biggest upsets.',
    },
    disagreed: {
      title: 'Where our AI judge disagreed',
      note: (decisions: number) =>
        `${decisions} ${decisions === 1 ? 'decision' : 'decisions'} with a different winner.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: 'Mixed martial artist',
    height: (inches: number) => `${inches} in`,
  },
};
