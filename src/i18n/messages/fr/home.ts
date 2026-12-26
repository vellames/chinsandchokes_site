import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "des poids légers"; a list that isn't a weight class reads "en catchweight". */
const ofDivision = (division: string) =>
  /^poids /i.test(division) ? `des ${lower(division)}` : `en ${lower(division)}`;

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `A battu ${opponent}.`;
  return outcome === 'loss' ? `A perdu contre ${opponent}.` : `A affronté ${opponent}.`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: 'Les premiers articles arrivent',
  /** A number as a share, in large type. */
  percent: (value: number) => `${value}\u00a0%`,
  /** For search engines and shared links. */
  meta: {
    title: "Classements UFC selon l'Elo et tous les combats, round par round",
    description:
      "Qui est le meilleur combattant de l'UFC\u00a0? Nos propres classements selon l'Elo, catégorie par catégorie, et tous les combats round par round, avec les cartes officielles à côté de notre juge IA.",
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: "Qui est le <best>meilleur</best> combattant de l'UFC\u00a0?",
    text: "Chaque combattant a un seul chiffre, notre Elo. Une victoire, et il monte. Une victoire contre quelqu'un de fort, et il monte encore plus.",
    howItWorks: 'Comment marche ce chiffre',
    compare: 'Comparer deux combattants',
    leaders: 'Les meilleurs du moment, tous poids confondus',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division: string, champion: boolean, form: string | null) => {
      const title = champion ? `Ceinture ${ofDivision(division)}` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed: number) => `Voir le top ${listed}, pound for pound`,
  },
  moves: {
    title: (event: string) => `${event}\u00a0: qui a bougé`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline: string | null, day: string) =>
      `${headline ? `${headline}. ` : ''}Points gagnés ou perdus le ${day}.`,
    climbs: 'Plus fortes hausses',
    drops: 'Plus fortes baisses',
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
      `${against(outcome, opponent)} Désormais ${elo}${place ? `, n°\u00a0${place.rank} ${ofDivision(place.division)}` : ''}`,
    seeAll: (fights: number) => `Voir les ${fights} combats`,
  },
  eras: {
    kicker: 'Ères',
    title: 'Qui a régné sur chaque catégorie\u00a0?',
    /** `reign` is how long, from the domain: "3 years in a row, 2018 to 2020". */
    text: (fighter: string, division: string, reign: string) =>
      `Le n°\u00a01 de notre Elo à la fin de chaque année, à côté du vainqueur du dernier combat pour le titre. ${fighter} a été notre n°\u00a01 ${ofDivision(division)} pendant ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter: string, reign: string) => `${fighter}, ${reign}`,
    more: 'Voir les ères',
  },
  question: {
    kicker: 'À vous de jouer',
    title: "Qui a atteint l'Elo le plus haut\u00a0?",
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event: string, day: string) => `après ${event}, ${day}`,
  },
  upset: {
    kicker: 'La plus grosse surprise enregistrée',
    title: (winner: string, loser: string, chance: number) =>
      `${winner} a battu ${loser}. Notre Elo donnait ${chance}\u00a0% de chances à ${winner}.`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO in round 1". */
    text: (ending: string, event: string, day: string) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: "Là où notre juge IA n'était pas d'accord",
    text: 'Des décisions récentes où il a vu un autre vainqueur que les juges officiels.',
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    roundByRound: 'Voir ce combat round par round',
    also: "Pas d'accord ici non plus",
    /** Both come from the domain: "Strickland, split decision" and "Chimaev 48–47". */
    cards: (official: string, ai: string | null) =>
      `Officiel\u00a0: ${official}. Notre juge IA\u00a0: ${ai ?? ''}.`,
    every: 'Tous les combats, round par round',
  },
  divisions: {
    title: 'Les meilleurs de chaque catégorie',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay: string | null) =>
      `Notre ordre, avec pour repère la place de chacun au classement officiel de l'UFC${officialDay ? ` du ${officialDay}` : ''}.`,
    /** The name of the control that picks a division. */
    label: 'Catégorie',
    full: (division: string) => `Classement complet ${ofDivision(division)}`,
  },
  peaks: {
    title: 'Les Elo les plus hauts jamais atteints',
    text: 'Le meilleur chiffre de chaque combattant.',
    when: (event: string, day: string) => `Après ${event}, ${day}`,
    more: 'Tous les records et les plus grosses surprises',
  },
  news: {
    title: 'Actus et analyses',
    all: 'Tous les articles',
  },
};
