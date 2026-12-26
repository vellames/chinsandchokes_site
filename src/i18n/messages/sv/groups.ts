import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Varje fighter i vår topp ${top} i en viktklass ger poäng: ${first} för ettan, ${second} för tvåan, ner till 1 för nr\u00a0${top}.`;

const through = (day: string | null) => (day ? ` Matcher till och med ${day}.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `, med ${names.join(', ')}${more ? ' med flera' : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: 'Alla rankingar',
  empty: {
    title: 'Tabellen är på väg',
    text: 'Den dyker upp här efter den första uppdateringen av rankingen.',
  },
  today: 'I dag',
  /** After the number of a row. Must stay short. */
  points: 'poäng',
  /** A few names in a row. */
  names: (names) => names.join(', '),
  countries: {
    meta: {
      title: 'UFC-ranking per land: i dag och genom tiderna',
      description:
        'Vilket land har de bästa UFC-fightrarna? Alla länder rankade enligt vår Elo, i dag och i UFC:s historia.',
    },
    title: 'Ranking per land',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day) =>
      `Vilket land har de bästa UFC-fightrarna, i dag och genom historien. Öppna ett land för att se dess fighters.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count, top, name, rank, division) =>
      `${count} i topp ${top}. Bäst: ${name}, nr\u00a0${rank} i ${lower(division)}`,
    ever: {
      title: 'Genom tiderna',
      text: (men, women) =>
        `Hur många av de ${men} bästa herrarna och de ${women} bästa damerna i UFC:s historia som varje land har, efter den högsta Elo de nådde.`,
      /** After the number of a row. Must stay short. */
      unit: 'av de bästa',
    },
    note: 'England, Skottland, Wales och Nordirland räknas som Storbritannien, eftersom vår data inte alltid skiljer dem åt. Landet är det som varje fighter står under i dag.',
    all: 'Alla länder',
  },
  country: {
    metaTitle: (country) => `${country}: bästa UFC-fightrarna, i dag och genom tiderna`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country, names, more) =>
      `UFC-fightrarna från ${country} enligt vår Elo, i dag och genom historien${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'MMA-team rankade efter sina UFC-fighters',
      description:
        'Vilket gym har de bästa UFC-fightrarna just nu? Alla team rankade enligt vår Elo, med en sida för vart och ett.',
    },
    title: 'Ranking per team',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day) =>
      `Vilket gym har de bästa UFC-fightrarna just nu. Öppna ett för att se vilka som tränar där.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top, first, second, least) =>
      `${earns(top, first, second)} Ett team behöver minst ${least} av dem för att vara med här.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count, top, names, more) =>
      `${count} i topp ${top}: ${names.join(', ')}${more > 0 ? ` och ${more} till` : ''}`,
    noAllTime:
      'Det finns ingen tabell genom tiderna: för många gamla matcher vet vi inte var fightern tränade, så den skulle inte bli rättvis. Öppna ett team för att se dess facit i matcherna vi känner till.',
    all: 'Alla team med tre fighters eller fler',
  },
  team: {
    metaTitle: (team) => `${team}: facit i UFC, fighters och matcher`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team, names, more) =>
      `Hur det går för ${team} i UFC: vinster, förluster, matcher och fighters enligt vår Elo${withNames(names, more)}.`,
  },
};
