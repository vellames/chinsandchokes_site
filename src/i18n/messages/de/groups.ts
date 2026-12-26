import type { Messages } from '..';

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Jeder Kämpfer in unseren Top ${top} einer Gewichtsklasse bringt Punkte: ${first} für die Nr.\u00a01, ${second} für die Nr.\u00a02, bis hinunter zu 1 für die Nr.\u00a0${top}.`;

const through = (day: string | null) => (day ? ` Kämpfe bis ${day}.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `, mit ${names.join(', ')}${more ? ' und weiteren' : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: 'Alle Ranglisten',
  empty: {
    title: 'Die Tabelle ist unterwegs',
    text: 'Sie erscheint hier nach der ersten Aktualisierung der Wertungen.',
  },
  today: 'Heute',
  /** After the number of a row. Must stay short. */
  points: 'Punkte',
  /** A few names in a row. */
  names: (names) => names.join(', '),
  countries: {
    meta: {
      title: 'UFC-Ranglisten nach Land: heute und aller Zeiten',
      description:
        'Welches Land hat die besten UFC-Kämpfer? Alle Länder nach unserem Elo geordnet, heute und in der UFC-Geschichte.',
    },
    title: 'Ranglisten nach Land',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day) =>
      `Welches Land die besten UFC-Kämpfer hat, heute und in der Geschichte. Öffne eines, um seine Kämpfer zu sehen.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count, top, name, rank, division) =>
      `${count} in den Top ${top}. Am besten platziert: ${name}, Nr.\u00a0${rank} im ${division}`,
    ever: {
      title: 'Aller Zeiten',
      text: (men, women) =>
        `Wie viele der ${men} besten Männer und ${women} besten Frauen der UFC-Geschichte jedes Land hat, nach dem höchsten Elo, das sie erreicht haben.`,
      /** After the number of a row. Must stay short. */
      unit: 'der Besten',
    },
    note: 'England, Schottland, Wales und Nordirland zählen als Vereinigtes Königreich, weil unsere Daten sie nicht immer auseinanderhalten. Es gilt das Land, unter dem jeder Kämpfer heute geführt wird.',
    all: 'Alle Länder',
  },
  country: {
    metaTitle: (country) => `${country}: die besten UFC-Kämpfer, heute und aller Zeiten`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country, names, more) =>
      `${country}: die UFC-Kämpfer des Landes nach unserem Elo, heute und in der Geschichte${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'MMA-Teams, geordnet nach ihren UFC-Kämpfern',
      description:
        'Welches Gym hat im Moment die besten UFC-Kämpfer? Alle Teams nach unserem Elo geordnet, mit einer Seite für jedes.',
    },
    title: 'Ranglisten nach Team',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day) =>
      `Welches Gym im Moment die besten UFC-Kämpfer hat. Öffne eines, um zu sehen, wer dort trainiert.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top, first, second, least) =>
      `${earns(top, first, second)} Ein Team braucht mindestens ${least} davon, um hier zu stehen.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count, top, names, more) =>
      `${count} in den Top ${top}: ${names.join(', ')}${more > 0 ? ` und ${more} weitere` : ''}`,
    noAllTime:
      'Eine Tabelle aller Zeiten gibt es nicht: Bei vielen alten Kämpfen wissen wir nicht, wo der Kämpfer trainiert hat, das wäre also nicht fair. Öffne ein Team, um seine Bilanz in den Kämpfen zu sehen, die wir kennen.',
    all: 'Alle Teams mit drei oder mehr Kämpfern',
  },
  team: {
    metaTitle: (team) => `${team}: UFC-Bilanz, Kämpfer und Kämpfe`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team, names, more) =>
      `${team} in der UFC: Siege, Niederlagen, Kämpfe und Kämpfer nach unserem Elo${withNames(names, more)}.`,
  },
};
