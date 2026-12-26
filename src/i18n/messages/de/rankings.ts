import type { Messages } from '..';

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'UFC-Ranglisten nach Elo: Pound for Pound und alle Gewichtsklassen',
    description:
      'Wer ist wirklich vorn? Unsere eigenen UFC-Ranglisten, errechnet aus jedem Ergebnis seit 1993: Pound for Pound und alle Gewichtsklassen.',
  },
  empty: {
    title: 'Die Ranglisten sind unterwegs',
    text: 'Die ersten Listen kommen bald.',
  },
  title: 'Ranglisten',
  intro:
    'Hier stimmt niemand ab. Unsere Zahlen stammen allein aus Ergebnissen: wer wen besiegt hat, und wie.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day) => `Kämpfe bis ${day}`,
  howEloWorks: 'So funktioniert unser Elo',
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'Auf dieser Seite',
  poundForPound: {
    title: 'Pound for Pound',
    text: 'Die besten Kämpfer, egal was sie wiegen. Männer und Frauen treffen nie aufeinander, deshalb gibt es je eine Liste.',
    /** The label of the two buttons that pick the list. */
    list: 'Liste',
    men: 'Männer',
    women: 'Frauen',
    /** `name` is the list: "Men's pound for pound". */
    seeAll: (fighters, name) => `Alle ${fighters} ansehen: ${name}`,
  },
  divisions: {
    men: 'Gewichtsklassen der Männer',
    women: 'Gewichtsklassen der Frauen',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top, day) =>
      `Die Top ${top} jeder Klasse. Unter jedem Namen steht der Platz in der Rangliste der UFC vom ${day}, nur zum Vergleich.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'Mehr Ranglisten',
    leagues: {
      title: 'Jenseits der UFC',
      note: 'Die Besten von PFL, KSW, Oktagon und Rizin.',
    },
    countries: {
      title: 'Nach Land',
      note: 'Wer die besten Kämpfer hat, heute und in der Geschichte.',
    },
    teams: {
      title: 'Nach Team',
      note: 'Die besten Gyms im Moment, und wer dort trainiert.',
    },
    eras: {
      title: 'Wer welche Gewichtsklasse beherrscht hat',
      note: 'Unsere Nr.\u00a01 am Ende jedes Jahres, neben den Titelkämpfen.',
    },
    timeMachine: {
      title: 'Die Rangliste an jedem beliebigen Tag',
      note: 'Wähl einen Tag seit 1993 und sieh, wer oben stand.',
    },
  },
  elo: {
    text: 'Bei einem Sieg steigt die Zahl. Bei einem Sieg gegen jemand Starken steigt sie stärker. Auch die Art des Sieges zählt, und wie lange jemand pausiert hat.',
    link: 'Die ganze Erklärung lesen',
  },
  list: {
    /** `name` is the list: "Lightweight", "Men's pound for pound". */
    metaTitle: (name) => `UFC-Rangliste nach Elo: ${name}`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names, more) =>
      `Unsere eigene Rangliste, allein aus Ergebnissen: ${names.join(', ')} und ${more} weitere.`,
    all: 'Alle Ranglisten',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters, day) =>
      `${fighters} Kämpfer, geordnet nach unserem Elo. Kämpfe bis ${day}. <link>So funktioniert es</link>`,
    /** The label of the links to every other list. */
    lists: 'Ranglisten',
    official: (day) =>
      `Die UFC-Rangliste ist die, die die UFC am ${day} veröffentlicht hat. Wir zeigen sie zum Vergleich, an unseren Zahlen ändert sie nichts.`,
  },
};
