import { plural } from '@/core/format';
import type { Messages } from '..';

/** A division inside a sentence: "lehká váha", but "P4P, muži" stays as it is. */
const lower = (text: string) =>
  /^\p{Lu}\p{Ll}/u.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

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

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Každý bojovník v naší top ${top} některé divize získává body: ${first} za č. 1, ${second} za č. 2 a tak dál až po 1 bod za č. ${top}.`;

const through = (day: string | null) => (day ? ` Zápasy do ${day}.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `: ${names.join(', ')}${more ? ' a další' : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: 'Všechny žebříčky',
  empty: {
    title: 'Tabulka je na cestě',
    text: 'Objeví se tu po první aktualizaci žebříčků.',
  },
  today: 'Dnes',
  /** After the number of a row. Must stay short. */
  points: 'b.',
  /** A few names in a row. */
  names: (names) => names.join(', '),
  countries: {
    meta: {
      title: 'Žebříčky UFC podle zemí: dnes a v historii',
      description:
        'Která země má nejlepší bojovníky UFC? Všechny země seřazené podle našeho Elo, dnes i v historii UFC.',
    },
    title: 'Žebříčky podle zemí',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day) =>
      `Která země má nejlepší bojovníky UFC, dnes a v historii. Otevřete zemi a uvidíte její bojovníky.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count, top, name, rank, division) =>
      `${count} v top ${top}. Nejvýš: ${name}, č. ${rank}, ${lower(division)}`,
    ever: {
      title: 'V historii',
      text: (men, women) =>
        `Kolik ${from(men)} nejlepších mužů a ${women} nejlepších žen historie UFC má která země, podle nejvyššího Elo, kterého dosáhli.`,
      /** After the number of a row. Must stay short. */
      unit: 'z nejlepších',
    },
    note: 'Anglie, Skotsko, Wales a Severní Irsko se počítají jako Spojené království, protože je naše data ne vždy rozlišují. Země je ta, pod kterou je bojovník uveden dnes.',
    all: 'Všechny země',
  },
  country: {
    metaTitle: (country) => `${country}: nejlepší bojovníci UFC, dnes a v historii`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country, names, more) =>
      `${country} a bojovníci UFC podle našeho Elo, dnes a v historii${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'Týmy MMA seřazené podle svých bojovníků v UFC',
      description:
        'Který gym má právě teď nejlepší bojovníky UFC? Všechny týmy seřazené podle našeho Elo, každý se svou stránkou.',
    },
    title: 'Žebříčky podle týmů',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day) =>
      `Který gym má právě teď nejlepší bojovníky UFC. Otevřete tým a uvidíte, kdo v něm trénuje.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top, first, second, least) =>
      `${earns(top, first, second)} Aby tu tým byl, potřebuje jich aspoň ${least}.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count, top, names, more) =>
      `${count} v top ${top}: ${names.join(', ')}${more > 0 ? plural('cs', more, { one: ' a 1 další', few: ` a další ${more}`, other: ` a dalších ${more}` }) : ''}`,
    noAllTime:
      'Historická tabulka tu není: u mnoha starých zápasů nevíme, kde bojovník trénoval, takže by nebyla férová. Otevřete tým a uvidíte jeho bilanci v zápasech, které známe.',
    all: 'Všechny týmy se třemi a více bojovníky',
  },
  team: {
    metaTitle: (team) => `${team}: bilance v UFC, bojovníci a zápasy`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team, names, more) =>
      `Jak si ${team} vede v UFC: výhry, prohry, zápasy a bojovníci podle našeho Elo${withNames(names, more)}.`,
  },
};
