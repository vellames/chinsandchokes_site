import { plural } from '@/core/format';
import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

/** A division inside a sentence: "lehká váha", but "P4P, muži" stays as it is. */
const lower = (text: string) =>
  /^\p{Lu}\p{Ll}/u.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `Výhra, soupeř ${opponent}.`;
  return outcome === 'loss' ? `Prohra, soupeř ${opponent}.` : `Zápas, soupeř ${opponent}.`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: 'První články jsou na cestě',
  /** A number as a share, in large type. */
  percent: (value) => `${value}\u00a0%`,
  /** For search engines and shared links. */
  meta: {
    title: 'Žebříčky UFC podle Elo a každý zápas obodovaný kolo po kole',
    description:
      'Kdo je nejlepší bojovník UFC? Naše vlastní žebříčky Elo, divizi po divizi, a každý zápas kolo po kole, s oficiálními kartami vedle našeho AI rozhodčího.',
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: 'Kdo je <best>nejlepší</best> bojovník UFC?',
    text: 'Každý bojovník má jedno číslo, naše Elo. Vyhraje a číslo jde nahoru. Porazí někoho silného a jde nahoru víc.',
    howItWorks: 'Jak to číslo funguje',
    compare: 'Srovnat dva bojovníky',
    leaders: 'Nejlepší právě teď, v jakékoli váze',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division, champion, form) => {
      const title = champion ? `${division}, pás UFC` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed) => `Zobrazit top ${listed} bez rozdílu vah`,
  },
  moves: {
    title: (event) => `Kdo se pohnul: ${event}`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline, day) => `${headline ? `${headline}. ` : ''}Získané a ztracené body, ${day}.`,
    climbs: 'Největší vzestupy',
    drops: 'Největší pády',
    /** Who gained points: the result, then how the fight ended (`ending`, like "Split decision"). */
    climbed: (outcome, opponent, ending) => `${against(outcome, opponent)} ${ending}`,
    /** Who lost points: the result, then today's Elo and, in our top 15, the place in the division. */
    dropped: (outcome, opponent, elo, place) =>
      `${against(outcome, opponent)} Teď ${elo}${place ? `, č. ${place.rank}, ${lower(place.division)}` : ''}`,
    seeAll: (fights) =>
      plural('cs', fights, {
        one: `Zobrazit ${fights} zápas`,
        few: `Zobrazit všechny ${fights} zápasy`,
        other: `Zobrazit všech ${fights} zápasů`,
      }),
  },
  eras: {
    kicker: 'Éry',
    title: 'Kdo vládl které divizi?',
    /** `reign` is how long, from the domain: "3 years in a row, 2018 to 2020". */
    text: (fighter, division, reign) =>
      `Jednička našeho Elo na konci každého roku a vedle ní vítěz posledního titulového zápasu. ${division}: ${fighter} jako naše jednička, ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter, reign) => `${fighter}, ${reign}`,
    more: 'Zobrazit éry',
  },
  question: {
    kicker: 'Zkuste hádat',
    title: 'Kdo se dostal na vyšší Elo?',
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event, day) => `po ${event}, ${day}`,
  },
  upset: {
    kicker: 'Největší zaznamenané překvapení',
    title: (winner, loser, chance) =>
      `${winner} poráží ${loser}. Naše Elo dávalo vítězi šanci ${chance}\u00a0%.`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO in round 1". */
    text: (ending, event, day) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: 'Kde náš AI rozhodčí nesouhlasil',
    text: 'Nedávná rozhodnutí, u kterých viděl jiného vítěze než oficiální rozhodčí.',
    eventDay: (event, day) => `${event}, ${day}`,
    roundByRound: 'Projít tenhle zápas kolo po kole',
    also: 'Nesouhlasil i tady',
    /** Both come from the domain: "Strickland, split decision" and "Chimaev 48–47". */
    cards: (official, ai) => `Oficiálně: ${official}. Náš AI rozhodčí: ${ai ?? ''}.`,
    every: 'Všechny zápasy kolo po kole',
  },
  divisions: {
    title: 'Kdo je nejlepší v které váze',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay) =>
      `Naše pořadí, pro srovnání s místem každého bojovníka ve vlastním žebříčku UFC${officialDay ? ` (${officialDay})` : ''}.`,
    /** The name of the control that picks a division. */
    label: 'Divize',
    full: (division) => `Celý žebříček: ${lower(division)}`,
  },
  peaks: {
    title: 'Nejvyšší Elo, jakého kdo dosáhl',
    text: 'Nejlepší číslo každého bojovníka.',
    when: (event, day) => `Po ${event}, ${day}`,
    more: 'Všechny rekordy a největší překvapení',
  },
  news: {
    title: 'Zprávy a rozbory',
    all: 'Všechny články',
  },
};
