import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `Vann mot ${opponent}.`;
  return outcome === 'loss' ? `Förlorade mot ${opponent}.` : `Mötte ${opponent}.`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: 'De första artiklarna är på väg',
  /** A number as a share, in large type. */
  percent: (value) => `${value}\u00a0%`,
  /** For search engines and shared links. */
  meta: {
    title: 'UFC-ranking enligt Elo, och varje match dömd rond för rond',
    description:
      'Vem är den bästa fightern i UFC? Våra egna Elo-rankingar, viktklass för viktklass, och varje match rond för rond, med de officiella korten bredvid vår AI-domare.',
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: 'Vem är den <best>bästa</best> fightern i UFC?',
    text: 'Varje fighter får en siffra, vår Elo. Vinn och den går upp. Slå någon stark och den går upp mer.',
    howItWorks: 'Så funkar siffran',
    compare: 'Jämför två fighters',
    leaders: 'Bäst just nu, oavsett vikt',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division, champion, form) => {
      const title = champion ? `Mästare i ${lower(division)}` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed) => `Se topp ${listed}, pound for pound`,
  },
  moves: {
    title: (event) => `Vilka som rörde sig på ${event}`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline, day) => `${headline ? `${headline}. ` : ''}Vunna och förlorade poäng ${day}.`,
    climbs: 'Största lyften',
    drops: 'Största tappen',
    /** Who gained points: the result, then how the fight ended (`ending`, like "Split decision"). */
    climbed: (outcome, opponent, ending) => `${against(outcome, opponent)} ${ending}`,
    /** Who lost points: the result, then today's Elo and, in our top 15, the place in the division. */
    dropped: (outcome, opponent, elo, place) =>
      `${against(outcome, opponent)} Nu ${elo}${place ? `, nr\u00a0${place.rank} i ${lower(place.division)}` : ''}`,
    seeAll: (fights) => `Se alla ${fights} matcher`,
  },
  eras: {
    kicker: 'Eror',
    title: 'Vem styrde varje viktklass?',
    /** `reign` is how long, from the domain: "3 years in a row, 2018 to 2020". */
    text: (fighter, division, reign) =>
      `Ettan i vår Elo i slutet av varje år, bredvid den som vann den senaste titelmatchen. ${fighter} var vår etta i ${lower(division)}: ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter, reign) => `${fighter}, ${reign}`,
    more: 'Se erorna',
  },
  question: {
    kicker: 'Gissa',
    title: 'Vem nådde högst Elo?',
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event, day) => `efter ${event}, ${day}`,
  },
  upset: {
    kicker: 'Den största skrällen i vår data',
    title: (winner, loser, chance) =>
      `${winner} slog ${loser}. Vår Elo gav vinnaren ${chance}\u00a0% chans.`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO in round 1". */
    text: (ending, event, day) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: 'Där vår AI-domare inte höll med',
    text: 'Färska domslut där den hade en annan vinnare än de officiella domarna.',
    eventDay: (event, day) => `${event}, ${day}`,
    roundByRound: 'Se den här matchen rond för rond',
    also: 'Den höll inte med här heller',
    /** Both come from the domain: "Strickland, split decision" and "Chimaev 48–47". */
    cards: (official, ai) => `Officiellt: ${official}. Vår AI-domare: ${ai ?? ''}.`,
    every: 'Alla matcher, rond för rond',
  },
  divisions: {
    title: 'Vem som är bäst i varje viktklass',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay) =>
      `Vår ordning, med varje fighters plats i UFC:s egen ranking${officialDay ? ` från ${officialDay}` : ''} som referens.`,
    /** The name of the control that picks a division. */
    label: 'Viktklass',
    full: (division) => `Hela rankingen i ${lower(division)}`,
  },
  peaks: {
    title: 'Högsta Elo som någonsin nåtts',
    text: 'Varje fighters bästa siffra.',
    when: (event, day) => `Efter ${event}, ${day}`,
    more: 'Alla rekord och de största skrällarna',
  },
  news: {
    title: 'Nyheter och analyser',
    all: 'Alla artiklar',
  },
};
