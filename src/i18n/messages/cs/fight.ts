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

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup) => `${matchup}: bodování kolo po kole`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline, dek, event, day) => `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event, division, isTitle, day) =>
    `<event>${event}</event> · ${isTitle ? `${division}, titulový zápas` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: 'Kdo by vyhrál, kdyby se utkali dnes?',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: 'Zápas v pruhu',
    scorecards: 'Bodování',
    elo: 'Body Elo',
  },
  /** A chip and the title of its section. */
  roundByRound: 'Kolo po kole',
  /** A chip and the title of its section. */
  keepExploring: 'Pokračujte dál',
  strip: {
    title: 'Zápas v jednom pruhu',
    text: 'Každý sloupec se naklání k bojovníkovi, kterému dal kolo náš AI rozhodčí. Čím delší, tím si byl jistější.',
  },
  scorecards: {
    title: 'Karty rozhodčích',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: 'Karty rozhodčích v okamžiku ukončení',
  },
  wholeFight: 'Celý zápas',
  lesson: 'Na co se dívat příště',
  stories: 'Články o obou bojovnících',
  more: (event) => `Další zápasy: ${event}`,
  fullCard: 'Zobrazit celou kartu',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: 'Kdyby se utkali dnes',
      note: 'Koho favorizuje naše Elo a čísla vedle sebe.',
    },
    /** Under the name of each fighter. */
    fighter: 'Elo v průběhu let, všechny zápasy a statistiky.',
    ranking: {
      title: (division) => `Žebříček: ${lower(division)}`,
      note: (fighters) => `${allFighters(fighters)} podle našeho Elo.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division) => `Éry: ${lower(division)}`,
      note: 'Naše jednička na konci každého roku a vedle ní titulové zápasy.',
    },
    disagreed: {
      title: 'Další podobná rozhodnutí',
      note: 'Všechny zápasy, kde náš AI rozhodčí viděl jiného vítěze.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place) => `Č. ${place} mezi největšími překvapeními`,
      note: 'Podívejte se na výhry, které naše Elo čekalo nejméně.',
    },
  },
};
