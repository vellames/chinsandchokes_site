/** The page of one fight, round by round. */
export const fight = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup: string) => `${matchup} scorecard, round by round`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline: string, dek: string, event: string, day: string) =>
      `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event: string, division: string, isTitle: boolean, day: string) =>
    `<event>${event}</event> · ${isTitle ? `${division} title fight` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: 'Who wins if they fight today?',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: 'In one strip',
    scorecards: 'Scorecards',
    elo: 'Elo points',
  },
  /** A chip and the title of its section. */
  roundByRound: 'Round by round',
  /** A chip and the title of its section. */
  keepExploring: 'Keep exploring',
  strip: {
    title: 'The fight in one strip',
    text: 'Each bar leans to the fighter our AI judge gave the round to. Longer means it was more sure.',
  },
  scorecards: {
    title: 'The scorecards',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: 'The scorecards when it ended',
  },
  wholeFight: 'The whole fight',
  lesson: 'What to watch for next time',
  stories: 'Stories with both fighters',
  more: (event: string) => `More from ${event}`,
  fullCard: 'See the full card',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: 'If they fought today',
      note: 'Who our Elo favors, and the numbers side by side.',
    },
    /** Under the name of each fighter. */
    fighter: 'Elo over the years, every fight and stats.',
    ranking: {
      title: (division: string) => `${division} ranking`,
      note: (fighters: number) => `All ${fighters} fighters, by our Elo.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division: string) => `${division} eras`,
      note: 'Our No. 1 at the end of every year, next to the title fights.',
    },
    disagreed: {
      title: 'More decisions like this one',
      note: 'Every fight where our AI judge had a different winner.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place: number) => `No. ${place} on the biggest upsets`,
      note: 'See the wins our Elo expected least.',
    },
  },
};
