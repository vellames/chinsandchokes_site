import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "in het lichtgewicht"; a list that isn't a weight class reads "in catchweight". */
const inDivision = (division: string) =>
  /gewicht/i.test(division) ? `in het ${lower(division)}` : `in ${lower(division)}`;

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Elke vechter in onze top ${top} van een divisie levert punten op: ${first} voor de nr. 1, ${second} voor de nr. 2, aflopend tot 1 voor de nr. ${top}.`;

const through = (day: string | null) => (day ? ` Gevechten tot en met ${day}.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `, met ${names.join(', ')}${more ? ' en meer' : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: 'Alle ranglijsten',
  empty: {
    title: 'De tabel komt eraan',
    text: 'Ze verschijnt hier na de eerste update van de ratings.',
  },
  today: 'Vandaag',
  /** After the number of a row. Must stay short. */
  points: 'punten',
  /** A few names in a row. */
  names: (names: readonly string[]) => names.join(', '),
  countries: {
    meta: {
      title: 'UFC-ranglijsten per land: vandaag en aller tijden',
      description:
        'Welk land heeft de beste UFC-vechters? Elk land gerangschikt volgens onze Elo, vandaag en in de geschiedenis van de UFC.',
    },
    title: 'Ranglijsten per land',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `Welk land de beste UFC-vechters heeft, vandaag en in de geschiedenis. Open een land om de vechters te zien.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count: number, top: number, name: string, rank: number, division: string) =>
      `${count} in de top ${top}. Beste: ${name}, nr. ${rank} ${inDivision(division)}`,
    ever: {
      title: 'Aller tijden',
      text: (men: number, women: number) =>
        `Hoeveel van de ${men} beste mannen en ${women} beste vrouwen uit de geschiedenis van de UFC elk land heeft, op de hoogste Elo die ze bereikten.`,
      /** After the number of a row. Must stay short. */
      unit: 'van de besten',
    },
    note: 'Engeland, Schotland, Wales en Noord-Ierland tellen als het Verenigd Koninkrijk, omdat onze data ze niet altijd uit elkaar houdt. Het land is dat waaronder elke vechter vandaag staat vermeld.',
    all: 'Alle landen',
  },
  country: {
    metaTitle: (country: string) => `${country}: beste UFC-vechters, vandaag en aller tijden`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country: string, names: readonly string[], more: boolean) =>
      `De UFC-vechters uit ${country} volgens onze Elo, vandaag en in de geschiedenis${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'MMA-teams gerangschikt op hun UFC-vechters',
      description:
        'Welke gym heeft op dit moment de beste UFC-vechters? Elk team gerangschikt volgens onze Elo, met een pagina voor elk team.',
    },
    title: 'Ranglijsten per team',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `Welke gym op dit moment de beste UFC-vechters heeft. Open een team om te zien wie er traint.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top: number, first: number, second: number, least: number) =>
      `${earns(top, first, second)} Een team heeft er minstens ${least} nodig om hier te staan.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count: number, top: number, names: readonly string[], more: number) =>
      `${count} in de top ${top}: ${names.join(', ')}${more > 0 ? ` en nog ${more}` : ''}`,
    noAllTime:
      'Er is geen tabel aller tijden: van veel oude gevechten weten we niet waar de vechter trainde, dus dat zou niet eerlijk zijn. Open een team om het record te zien in de gevechten die we kennen.',
    all: 'Elk team met drie of meer vechters',
  },
  team: {
    metaTitle: (team: string) => `${team}: UFC-record, vechters en gevechten`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team: string, names: readonly string[], more: boolean) =>
      `Hoe ${team} het doet in de UFC: zeges, nederlagen, gevechten en vechters volgens onze Elo${withNames(names, more)}.`,
  },
};
