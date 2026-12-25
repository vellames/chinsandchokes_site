/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `Beat ${opponent}.`;
  return outcome === 'loss' ? `Lost to ${opponent}.` : `Fought ${opponent}.`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: 'First stories are on the way',
  /** A number as a share, in large type. */
  percent: (value: number) => `${value}%`,
  /** For search engines and shared links. */
  meta: {
    title: 'UFC rankings by Elo, and every fight scored round by round',
    description:
      "Who's the best fighter in the UFC? Our own Elo rankings, division by division, and every fight round by round, with the official cards next to our AI judge.",
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: "Who's the <best>best</best> fighter in the UFC?",
    text: 'Every fighter gets one number, our Elo. Win and it goes up. Beat someone strong and it goes up more.',
    howItWorks: 'How the number works',
    compare: 'Compare two fighters',
    leaders: 'Best right now, at any weight',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division: string, champion: boolean, form: string | null) => {
      const title = champion ? `${division} champion` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed: number) => `See the top ${listed}, pound for pound`,
  },
  moves: {
    title: (event: string) => `Who moved at ${event}`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline: string | null, day: string) =>
      `${headline ? `${headline}. ` : ''}Points won or lost on ${day}.`,
    climbs: 'Biggest climbs',
    drops: 'Biggest drops',
    /** Who gained points: the result, then how the fight ended (`ending`, like "Split decision"). */
    climbed: (outcome: Outcome, opponent: string, ending: string) =>
      `${against(outcome, opponent)} ${ending}`,
    /** Who lost points: the result, then today's Elo and, in our top 15, the place in the division. */
    dropped: (
      outcome: Outcome,
      opponent: string,
      elo: number,
      place: { rank: number; division: string } | null,
    ) =>
      `${against(outcome, opponent)} Now ${elo}${place ? `, No. ${place.rank} at ${place.division.toLowerCase()}` : ''}`,
    seeAll: (fights: number) => `See all ${fights} fights`,
  },
  eras: {
    kicker: 'Eras',
    title: 'Who ruled each division?',
    /** `reign` is how long, from the domain: "3 years in a row, 2018 to 2020". */
    text: (fighter: string, division: string, reign: string) =>
      `The No. 1 in our Elo at the end of each year, next to who won the last title fight. ${fighter} was our No. 1 at ${division.toLowerCase()} for ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter: string, reign: string) => `${fighter}, ${reign}`,
    more: 'See the eras',
  },
  question: {
    kicker: 'Take a guess',
    title: 'Who reached the higher Elo?',
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event: string, day: string) => `after ${event}, ${day}`,
  },
  upset: {
    kicker: 'The biggest upset on record',
    title: (winner: string, loser: string, chance: number) =>
      `${winner} beat ${loser}. Our Elo gave the winner a ${chance}% chance.`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO in round 1". */
    text: (ending: string, event: string, day: string) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: 'Where our AI judge disagreed',
    text: 'Recent decisions where it had a different winner from the official judges.',
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    roundByRound: 'See this fight round by round',
    also: 'It also disagreed here',
    /** Both come from the domain: "Strickland, split decision" and "Chimaev 48–47". */
    cards: (official: string, ai: string | null) =>
      `Official: ${official}. Our AI judge: ${ai ?? ''}.`,
    every: 'Every fight, round by round',
  },
  divisions: {
    title: "Who's best at each weight",
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay: string | null) =>
      `Our order, with each fighter's place in the UFC's own ranking${officialDay ? ` of ${officialDay}` : ''} for reference.`,
    /** The name of the control that picks a division. */
    label: 'Division',
    full: (division: string) => `Full ${division} ranking`,
  },
  peaks: {
    title: 'The highest Elo ever reached',
    text: "Each fighter's best number.",
    when: (event: string, day: string) => `After ${event}, ${day}`,
    more: 'All records and the biggest upsets',
  },
  news: {
    title: 'News and breakdowns',
    all: 'All stories',
  },
};
