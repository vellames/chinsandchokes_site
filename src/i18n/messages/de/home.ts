import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `Sieg gegen ${opponent}.`;
  return outcome === 'loss' ? `Niederlage gegen ${opponent}.` : `Kampf gegen ${opponent}.`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: 'Die ersten Artikel sind unterwegs',
  /** A number as a share, in large type. */
  percent: (value) => `${value}\u00a0%`,
  /** For search engines and shared links. */
  meta: {
    title: 'UFC-Ranglisten nach Elo, und jeder Kampf Runde für Runde gewertet',
    description:
      'Wer ist der beste Kämpfer der UFC? Unsere eigenen Elo-Ranglisten, Gewichtsklasse für Gewichtsklasse, und jeder Kampf Runde für Runde, mit den offiziellen Punktzetteln neben unserem KI-Punktrichter.',
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: 'Wer ist der <best>beste</best> Kämpfer der UFC?',
    text: 'Jeder Kämpfer bekommt eine Zahl, unser Elo. Bei einem Sieg steigt sie. Bei einem Sieg gegen jemand Starken steigt sie stärker.',
    howItWorks: 'So funktioniert die Zahl',
    compare: 'Zwei Kämpfer vergleichen',
    leaders: 'Die Besten im Moment, über alle Gewichtsklassen',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division, champion, form) => {
      const title = champion ? `Champion im ${division}` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed) => `Die Top ${listed} ansehen, Pound for Pound`,
  },
  moves: {
    title: (event) => `Wer sich bei ${event} bewegt hat`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline, day) =>
      `${headline ? `${headline}. ` : ''}Gewonnene oder verlorene Punkte am ${day}.`,
    climbs: 'Größte Aufstiege',
    drops: 'Größte Abstiege',
    /** Who gained points: the result, then how the fight ended (`ending`, like "Split decision"). */
    climbed: (outcome, opponent, ending) => `${against(outcome, opponent)} ${ending}`,
    /** Who lost points: the result, then today's Elo and, in our top 15, the place in the division. */
    dropped: (outcome, opponent, elo, place) =>
      `${against(outcome, opponent)} Jetzt ${elo}${place ? `, Nr.\u00a0${place.rank} im ${place.division}` : ''}`,
    seeAll: (fights) => `Alle ${fights} Kämpfe ansehen`,
  },
  eras: {
    kicker: 'Ären',
    title: 'Wer hat welche Gewichtsklasse beherrscht?',
    /** `reign` is how long, from the domain: "3 years in a row, 2018 to 2020". */
    text: (fighter, division, reign) =>
      `Die Nr.\u00a01 unseres Elo am Ende jedes Jahres, daneben der Sieger des letzten Titelkampfs. ${fighter} war unsere Nr.\u00a01 im ${division}: ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter, reign) => `${fighter}, ${reign}`,
    more: 'Die Ären ansehen',
  },
  question: {
    kicker: 'Rate mal',
    title: 'Wer hat das höhere Elo erreicht?',
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event, day) => `nach ${event}, ${day}`,
  },
  upset: {
    kicker: 'Die größte erfasste Überraschung',
    title: (winner, loser, chance) =>
      `${winner} besiegte ${loser}. Unser Elo gab dem Sieg eine Chance von ${chance}\u00a0%.`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO in round 1". */
    text: (ending, event, day) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: 'Wo unser KI-Punktrichter anderer Meinung war',
    text: 'Aktuelle Punktentscheidungen, bei denen er einen anderen Sieger hatte als die offiziellen Punktrichter.',
    eventDay: (event, day) => `${event}, ${day}`,
    roundByRound: 'Diesen Kampf Runde für Runde ansehen',
    also: 'Auch hier war er anderer Meinung',
    /** Both come from the domain: "Strickland, split decision" and "Chimaev 48–47". */
    cards: (official, ai) => `Offiziell: ${official}. Unser KI-Punktrichter: ${ai ?? ''}.`,
    every: 'Alle Kämpfe, Runde für Runde',
  },
  divisions: {
    title: 'Wer in welcher Gewichtsklasse vorn liegt',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay) =>
      `Unsere Reihenfolge, zum Vergleich mit dem Platz jedes Kämpfers in der Rangliste der UFC${officialDay ? ` vom ${officialDay}` : ''}.`,
    /** The name of the control that picks a division. */
    label: 'Gewichtsklasse',
    full: (division) => `Ganze Rangliste: ${division}`,
  },
  peaks: {
    title: 'Die höchsten Elo-Werte aller Zeiten',
    text: 'Der beste Wert jedes Kämpfers.',
    when: (event, day) => `Nach ${event}, ${day}`,
    more: 'Alle Rekorde und die größten Überraschungen',
  },
  news: {
    title: 'News und Analysen',
    all: 'Alle Artikel',
  },
};
