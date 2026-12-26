import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `Wygrana, rywal: ${opponent}.`;
  return outcome === 'loss' ? `Porażka, rywal: ${opponent}.` : `Walka, rywal: ${opponent}.`;
};

/** A division inside a sentence: "waga lekka", but "P4P mężczyzn" stays as it is. */
const lower = (text: string) =>
  /^[A-ZĆŁŚŹŻ][a-ząćęłńóśźż]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: 'Pierwsze artykuły są w drodze',
  /** A number as a share, in large type. */
  percent: (value) => `${value}%`,
  /** For search engines and shared links. */
  meta: {
    title: 'Rankingi UFC według Elo i każda walka punktowana runda po rundzie',
    description:
      'Kto jest najlepszym zawodnikiem UFC? Nasze własne rankingi Elo, kategoria po kategorii, i każda walka runda po rundzie, z oficjalnymi kartami obok naszego sędziego AI.',
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: 'Kto jest <best>najlepszym</best> zawodnikiem UFC?',
    text: 'Każdy zawodnik dostaje jedną liczbę, nasze Elo. Wygrywasz, to rośnie. Pokonasz kogoś mocnego, to rośnie bardziej.',
    howItWorks: 'Jak działa ta liczba',
    compare: 'Porównaj dwóch zawodników',
    leaders: 'Najlepsi teraz, bez względu na wagę',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division, champion, form) => {
      const title = champion ? `${division}, pas UFC` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed) => `Zobacz top ${listed} rankingu P4P`,
  },
  moves: {
    title: (event) => `Ruchy w rankingu po gali ${event}`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline, day) =>
      `${headline ? `${headline}. ` : ''}Punkty zdobyte lub stracone tego dnia: ${day}.`,
    climbs: 'Największe awanse',
    drops: 'Największe spadki',
    /** Who gained points: the result, then how the fight ended (`ending`, like "Split decision"). */
    climbed: (outcome, opponent, ending) => `${against(outcome, opponent)} ${ending}`,
    /** Who lost points: the result, then today's Elo and, in our top 15, the place in the division. */
    dropped: (outcome, opponent, elo, place) =>
      `${against(outcome, opponent)} Teraz ${elo}${place ? `, nr ${place.rank} (${lower(place.division)})` : ''}`,
    seeAll: (fights) => `Zobacz wszystkie walki (${fights})`,
  },
  eras: {
    kicker: 'Ery',
    title: 'Kto rządził w każdej kategorii?',
    /** `reign` is how long, from the domain: "3 years in a row, 2018 to 2020". */
    text: (fighter, division, reign) =>
      `Nr 1 naszego Elo na koniec każdego roku, a obok ten, kto wygrał ostatnią walkę o pas. ${fighter}: nasz nr 1 (${lower(division)}), ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter, reign) => `${fighter}, ${reign}`,
    more: 'Zobacz ery',
  },
  question: {
    kicker: 'Zgadnij',
    title: 'Kto osiągnął wyższe Elo?',
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event, day) => `po gali ${event}, ${day}`,
  },
  upset: {
    kicker: 'Największa niespodzianka w naszych danych',
    title: (winner, loser, chance) =>
      `${winner} pokonuje ${loser}. Nasze Elo dawało tej wygranej ${chance}% szans.`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO in round 1". */
    text: (ending, event, day) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: 'Gdzie nasz sędzia AI miał inne zdanie',
    text: 'Ostatnie decyzje, w których widział innego zwycięzcę niż oficjalni sędziowie.',
    eventDay: (event, day) => `${event}, ${day}`,
    roundByRound: 'Zobacz tę walkę runda po rundzie',
    also: 'Tu też miał inne zdanie',
    /** Both come from the domain: "Strickland, split decision" and "Chimaev 48–47". */
    cards: (official, ai) => `Oficjalnie: ${official}. Nasz sędzia AI: ${ai ?? ''}.`,
    every: 'Wszystkie walki, runda po rundzie',
  },
  divisions: {
    title: 'Kto jest najlepszy w każdej wadze',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay) =>
      `Nasza kolejność, a dla porównania miejsce każdego zawodnika we własnym rankingu UFC${officialDay ? ` (stan na: ${officialDay})` : ''}.`,
    /** The name of the control that picks a division. */
    label: 'Kategoria',
    full: (division) => `Pełny ranking: ${lower(division)}`,
  },
  peaks: {
    title: 'Najwyższe Elo w historii',
    text: 'Najlepsza liczba każdego zawodnika.',
    when: (event, day) => `Po gali ${event}, ${day}`,
    more: 'Wszystkie rekordy i największe niespodzianki',
  },
  news: {
    title: 'Wiadomości i analizy',
    all: 'Wszystkie artykuły',
  },
};
