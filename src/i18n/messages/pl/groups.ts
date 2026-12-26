import type { Messages } from '..';

/** A division inside a sentence: "waga lekka", but "P4P mężczyzn" stays as it is. */
const lower = (text: string) =>
  /^[A-ZĆŁŚŹŻ][a-ząćęłńóśźż]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Każdy zawodnik z naszego top ${top} w kategorii zdobywa punkty: ${first} za nr 1, ${second} za nr 2 i tak dalej, aż do 1 za nr ${top}.`;

const through = (day: string | null) => (day ? ` Stan po walkach do: ${day}.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `, między innymi: ${names.join(', ')}${more ? ' i inni' : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: 'Wszystkie rankingi',
  empty: {
    title: 'Tabela jest w drodze',
    text: 'Pojawi się tu po pierwszej aktualizacji rankingów.',
  },
  today: 'Dziś',
  /** After the number of a row. Must stay short. */
  points: 'pkt',
  /** A few names in a row. */
  names: (names) => names.join(', '),
  countries: {
    meta: {
      title: 'Rankingi UFC według krajów: dziś i w historii',
      description:
        'Który kraj ma najlepszych zawodników UFC? Wszystkie kraje w rankingu według naszego Elo, dziś i w historii UFC.',
    },
    title: 'Rankingi według krajów',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day) =>
      `Który kraj ma najlepszych zawodników UFC, dziś i w historii. Otwórz kraj, żeby zobaczyć jego zawodników.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count, top, name, rank, division) =>
      `${count} w top ${top}. Najwyżej: ${name}, nr ${rank} (${lower(division)})`,
    ever: {
      title: 'W historii',
      text: (men, women) =>
        `Ilu z ${men} najlepszych mężczyzn i ${women} najlepszych kobiet w historii UFC ma każdy kraj, według najwyższego Elo, jakie osiągnęli.`,
      /** After the number of a row. Must stay short. */
      unit: 'z najlepszych',
    },
    note: 'Anglia, Szkocja, Walia i Irlandia Północna liczą się jako Wielka Brytania, bo nasze dane nie zawsze je rozróżniają. Kraj to ten, pod którym każdy zawodnik jest wpisany dziś.',
    all: 'Wszystkie kraje',
  },
  country: {
    metaTitle: (country) => `${country}: najlepsi zawodnicy UFC, dziś i w historii`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country, names, more) =>
      `${country}: zawodnicy UFC według naszego Elo, dziś i w historii${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'Kluby MMA w rankingu według ich zawodników UFC',
      description:
        'Który klub ma teraz najlepszych zawodników UFC? Wszystkie kluby w rankingu według naszego Elo, każdy ze swoją stroną.',
    },
    title: 'Rankingi według klubów',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day) =>
      `Który klub ma teraz najlepszych zawodników UFC. Otwórz klub, żeby zobaczyć, kto w nim trenuje.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top, first, second, least) =>
      `${earns(top, first, second)} Żeby tu być, klub potrzebuje co najmniej ${least} takich zawodników.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count, top, names, more) =>
      `${count} w top ${top}: ${names.join(', ')}${more > 0 ? ` i jeszcze ${more}` : ''}`,
    noAllTime:
      'Nie ma tabeli wszech czasów: przy wielu dawnych walkach nie wiemy, gdzie zawodnik trenował, więc nie byłaby uczciwa. Otwórz klub, żeby zobaczyć jego bilans w walkach, które znamy.',
    all: 'Wszystkie kluby z trzema lub więcej zawodnikami',
  },
  team: {
    metaTitle: (team) => `${team}: bilans w UFC, zawodnicy i walki`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team, names, more) =>
      `Jak radzi sobie w UFC klub ${team}: wygrane, porażki, walki i zawodnicy według naszego Elo${withNames(names, more)}.`,
  },
};
