import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "in het lichtgewicht"; a list that isn't a weight class reads "in catchweight". */
const inDivision = (division: string) =>
  /gewicht/i.test(division) ? `in het ${lower(division)}` : `in ${lower(division)}`;

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `Won van ${opponent}.`;
  return outcome === 'loss' ? `Verloor van ${opponent}.` : `Vocht tegen ${opponent}.`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: 'De eerste artikelen komen eraan',
  /** A number as a share, in large type. */
  percent: (value: number) => `${value}%`,
  /** For search engines and shared links. */
  meta: {
    title: 'UFC-ranglijsten volgens Elo, en elk gevecht ronde voor ronde gescoord',
    description:
      'Wie is de beste vechter van de UFC? Onze eigen Elo-ranglijsten, divisie voor divisie, en elk gevecht ronde voor ronde, met de officiële kaarten naast ons AI-jurylid.',
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: 'Wie is de <best>beste</best> vechter van de UFC?',
    text: 'Elke vechter krijgt één getal, onze Elo. Win je, dan gaat het omhoog. Versla je iemand die sterk is, dan gaat het verder omhoog.',
    howItWorks: 'Hoe het getal werkt',
    compare: 'Vergelijk twee vechters',
    leaders: 'De besten van nu, in welk gewicht ook',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division: string, champion: boolean, form: string | null) => {
      const title = champion ? `Kampioen ${inDivision(division)}` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed: number) => `Bekijk de top ${listed}, pound for pound`,
  },
  moves: {
    title: (event: string) => `Wie er bewoog op ${event}`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline: string | null, day: string) =>
      `${headline ? `${headline}. ` : ''}Punten gewonnen of verloren op ${day}.`,
    climbs: 'Grootste stijgers',
    drops: 'Grootste dalers',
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
      `${against(outcome, opponent)} Nu ${elo}${place ? `, nr. ${place.rank} ${inDivision(place.division)}` : ''}`,
    seeAll: (fights: number) => `Bekijk alle ${fights} gevechten`,
  },
  eras: {
    kicker: 'Tijdperken',
    title: 'Wie heerste in elke divisie?',
    /** `reign` is how long, from the domain: "3 years in a row, 2018 to 2020". */
    text: (fighter: string, division: string, reign: string) =>
      `De nr. 1 van onze Elo aan het eind van elk jaar, naast wie het laatste titelgevecht won. ${fighter} was onze nr. 1 ${inDivision(division)}: ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter: string, reign: string) => `${fighter}, ${reign}`,
    more: 'Bekijk de tijdperken',
  },
  question: {
    kicker: 'Doe een gok',
    title: 'Wie haalde de hoogste Elo?',
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event: string, day: string) => `na ${event}, ${day}`,
  },
  upset: {
    kicker: 'De grootste verrassing die we kennen',
    title: (winner: string, loser: string, chance: number) =>
      `${winner} won van ${loser}. Onze Elo gaf de winnaar ${chance}% kans.`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO in round 1". */
    text: (ending: string, event: string, day: string) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: 'Waar ons AI-jurylid het oneens was',
    text: 'Recente beslissingen waarin het een andere winnaar had dan de officiële juryleden.',
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    roundByRound: 'Bekijk dit gevecht ronde voor ronde',
    also: 'Hier was het het ook oneens',
    /** Both come from the domain: "Strickland, split decision" and "Chimaev 48–47". */
    cards: (official: string, ai: string | null) =>
      `Officieel: ${official}. Ons AI-jurylid: ${ai ?? ''}.`,
    every: 'Elk gevecht, ronde voor ronde',
  },
  divisions: {
    title: 'Wie de beste is in elk gewicht',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay: string | null) =>
      `Onze volgorde, met ter vergelijking de plek van elke vechter op de eigen ranglijst van de UFC${officialDay ? ` van ${officialDay}` : ''}.`,
    /** The name of the control that picks a division. */
    label: 'Divisie',
    full: (division: string) => `Volledige ranglijst ${inDivision(division)}`,
  },
  peaks: {
    title: 'De hoogste Elo ooit bereikt',
    text: 'Het beste getal van elke vechter.',
    when: (event: string, day: string) => `Na ${event}, ${day}`,
    more: 'Alle records en de grootste verrassingen',
  },
  news: {
    title: 'Nieuws en analyses',
    all: 'Alle artikelen',
  },
};
