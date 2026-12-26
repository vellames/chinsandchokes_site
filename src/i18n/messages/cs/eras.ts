import { plural } from '@/core/format';
import type { Messages } from '..';

const points = (n: number) => `${n} ${plural('cs', n, { one: 'bod', few: 'body', other: 'bodů' })}`;
const years = (n: number) => `${n} ${plural('cs', n, { one: 'rok', few: 'roky', other: 'let' })}`;

/** The number a Czech reader says first: 23 starts with "dvacet", 3 129 with "tři". */
const head = (n: number): number =>
  n >= 2000
    ? head(Math.floor(n / 1000))
    : n >= 1000
      ? 0
      : n >= 100
        ? Math.floor(n / 100) * 100
        : n >= 20
          ? Math.floor(n / 10) * 10
          : n;

/** "z 5", but "ze 3", "ze 7", "ze 100": "ze" before s-, š- and a cluster (dvou, tří, čtyř, sta). */
const from = (n: number) =>
  `${[2, 3, 4, 6, 7, 13, 14, 16, 17, 30, 40, 60, 70, 100, 200, 300, 400, 600, 700].includes(head(n)) ? 'ze' : 'z'} ${n}`;

/** A division inside a sentence: "lehká váha", but "P4P, muži" stays as it is. */
const lower = (text: string) =>
  /^\p{Lu}\p{Ll}/u.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: 'Éry UFC podle Elo: kdo vládl které divizi, rok po roce',
    description:
      'Jednička našeho Elo na konci každého roku a vedle ní vítěz posledního titulového zápasu. Podívejte se, kdo se v které divizi UFC udržel nahoře nejdéle.',
  },
  kicker: 'Éry · jednička našeho Elo, rok po roce',
  title: 'Kdo vládl které divizi?',
  legend: {
    no1: {
      term: 'Naše jednička',
      text: 'Nejvyšší Elo v divizi na konci roku mezi těmi, kdo v předchozích 18 měsících zápasili.',
    },
    era: {
      term: 'Éra',
      text: (n) =>
        `Stejná jednička ${plural('cs', n, { one: `${n} rok`, few: `${n} roky`, other: `${n} let` })} v řadě nebo déle. Na časové ose limetkově.`,
    },
    none: {
      term: 'Bez éry',
      text: (n) =>
        `Roky, kdy se jednička vystřídala dřív, než ji někdo udržel ${years(n)}. Na časové ose šedě.`,
    },
  },
  empty: 'Éry se tu objeví po první aktualizaci žebříčků.',
  men: 'Muži',
  women: 'Ženy',
  /** Column headers of the list of divisions. */
  columns: { division: 'Divize', now: 'Naše jednička dnes', longest: 'Nejdelší éra' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year) => `Poslední rok se zápasy: ${year}`,
    fresh: (year) => `Nově v roce ${year}`,
    streak: (n, since) => `${years(n)} v řadě, od roku ${since}`,
  },
  longest: (n, from, to) => `${years(n)}, ${from}–${to}`,
  noEra: {
    title: 'Zatím žádná éra',
    text: (n) => `Nikdo se jako jednička neudržel ${years(n)}`,
  },
  note: 'Časová osa začíná prvním rokem, ve kterém má divize v našich datech zápasy. Vyberte divizi a uvidíte každý rok, Elo jedničky a vítěze posledního titulového zápasu.',
  division: {
    /** `division` is the weight class: "Lightweight". */
    metaTitle: (division) => `Éry UFC, ${lower(division)}: jednička našeho Elo rok po roce`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 years in a row, 2018 to 2020"). */
    metaDescription: (division, longest) =>
      `${division}: kdo vedl divizi na konci každého roku a kdo vyhrál poslední titulový zápas.${longest ? ` Nejdéle nahoře: ${longest.name}, ${longest.reign}.` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division) => `<eras>Éry</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: 'Divize',
    title: (division) => `${division}: kdo tu vládl?`,
    /** The label of the list of eras, for screen readers. */
    eras: 'Éry',
    /** The years of an era. Must stay short. */
    span: (from, to) => `${from}–${to}`,
    asNo1: (n) => `${years(n)} jako naše jednička`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo, lead) =>
      `Nejvyšší Elo na konci roku ${elo}${lead === null ? '' : ` · největší náskok ${points(lead)}`}`,
    line: {
      title: 'Celý příběh na jednom řádku',
      text: 'Jeden čtvereček za každý rok. Horní řada je naše jednička. Spodní řada říká, jestli tentýž bojovník vyhrál i poslední titulový zápas divize.',
    },
    reigns: {
      title: 'Všechny jedničky, od nejnovější',
      text: 'Jeden řádek na bojovníka místo jednoho na rok. Rozbalte řádek a uvidíte každý rok.',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed, compared) => `${agreed} ${from(compared)}`,
        text: 'let se zaznamenaným titulovým zápasem, kdy naše jednička vyhrála i ten poslední.',
      },
      lead: {
        figure: points,
        text: (first, second, year) =>
          `největší náskok na naši dvojku: ${first} před ${second}, ${year}.`,
      },
      names: {
        figure: (fighters) =>
          `${fighters} ${plural('cs', fighters, { one: 'bojovník', few: 'bojovníci', other: 'bojovníků' })}`,
        text: (year) => `tolik jich od roku ${year ?? ''} zakončilo rok jako naše jednička.`,
      },
    },
    notes: {
      no1: '<strong>Naše jednička.</strong> Nejvyšší Elo hned po posledním zápase každého bojovníka, mezi těmi, kdo naposledy zápasili v této divizi a ne dřív než 18 měsíců před koncem roku. Kdo vyhrál poslední titulový zápas divize, zůstává v ní i po zápase v jiné divizi.',
      /** `<link>` goes to the page that explains our Elo. */
      title:
        '<strong>Poslední titulový zápas.</strong> Kdo vyhrál poslední titulový zápas divize, včetně zápasů o prozatímní titul. Uvolněné ani odebrané pásy nesledujeme, takže to jméno může patřit někomu, kdo už byl jinde. <link>Jak funguje naše Elo</link>',
    },
  },
};
