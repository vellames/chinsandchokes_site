import { plural } from '@/core/format';
import type { Messages } from '..';

/** A division inside a sentence: "lehká váha", but "P4P, muži" stays as it is. */
const lower = (text: string) =>
  /^\p{Lu}\p{Ll}/u.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** "Všichni 3 bojovníci", "Všech 15 bojovníků". */
const allFighters = (n: number) =>
  plural('cs', n, {
    one: `${n} bojovník`,
    few: `Všichni ${n} bojovníci`,
    other: `Všech ${n} bojovníků`,
  });

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name) => `${name}: bilance, statistiky a všechny zápasy`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name, record, fights) =>
      `${name}${record ? `: profesionální bilance ${record}` : ''}. ${fights} ${plural('cs', fights, { one: 'zápas', few: 'zápasy', other: 'zápasů' })} kolo po kole, s oficiálním bodováním a naším AI rozhodčím.`,
  },
  /** The main button. */
  compare: 'Srovnat s jiným bojovníkem',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'Elo v průběhu let',
    numbers: 'Statistiky',
    teams: 'Týmy',
  },
  /** A chip and the title of its section. */
  everyFight: 'Všechny zápasy',
  /** A chip and the title of its section. */
  keepExploring: 'Pokračujte dál',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: 'Kolik měl který večer cenu v našem Elo. Otevřete „Proč“ a uvidíte, odkud se body vzaly. „Před dalším“ ukazuje, jak se číslo pohnulo mezi zápasy: když někdejší soupeř vyhraje, zápas s ním váží víc, a když prohraje, tak méně.',
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      'Jsou tu i zápasy v jiných organizacích. V našem Elo se počítají se 41 % váhy zápasu v UFC a projeví se v řádku „Před dalším“ a v čísle, se kterým nováček přichází.',
    older: (fights) =>
      `Zobrazit ${fights} ${plural('cs', fights, { one: 'starší zápas', few: 'starší zápasy', other: 'starších zápasů' })}`,
    note: 'Body i Elo po zápase vycházejí jen z toho, co se do toho večera stalo. Počítají se i výsledky ze stejného večera, takže výhra občas stojí pár bodů. Zápasy bez výsledku a diskvalifikace se nepočítají. Staré turnaje měly několik zápasů za večer: změna za celý večer je u toho posledního.',
  },
  stories: (name) => `Články, ve kterých vystupuje ${name}`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name, rival) => `${name} vs. ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival, rank) => `Koho dnes favorizuje naše Elo. ${rival} je naše č. ${rank}.`,
    },
    ranking: {
      title: (division) => `Žebříček: ${lower(division)}`,
      note: (fighters) => `${allFighters(fighters)} podle našeho Elo.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division) => `Éry: ${lower(division)}`,
      note: 'Naše jednička na konci každého roku a vedle ní titulové zápasy.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place) => `Č. ${place} mezi nejvyššími Elo historie`,
      note: 'Podívejte se na nejlepší čísla a největší překvapení.',
    },
    disagreed: {
      title: 'Kde náš AI rozhodčí nesouhlasil',
      note: (decisions) => `${decisions} rozhodnutí s jiným vítězem.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: 'Bojovník MMA',
    height: (inches) => `${inches} in`,
  },
};
