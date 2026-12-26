import { plural } from '@/core/format';
import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('cs');
const fights = (n: number) =>
  `${count(n)} ${plural('cs', n, { one: 'zápas', few: 'zápasy', other: 'zápasů' })}`;

/** "a", "a a b", "a, b a c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} a ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: 'Rozhodčí UFC v číslech: kdo se s kým shodne',
    description:
      'Jak často dá každý oficiální rozhodčí UFC kolo stejnému bojovníkovi jako ostatní rozhodčí a jako náš AI rozhodčí.',
  },
  title: 'Rozhodčí UFC v číslech',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    'Jak často dá každý oficiální rozhodčí kolo stejnému bojovníkovi jako rozhodčí, kteří sedí vedle něj, a jako náš AI rozhodčí. <link>Jak funguje náš AI rozhodčí</link>',
  empty: 'Rozhodčí se tu objeví po prvním importu zápasů s bodováním.',
  field: {
    title: 'Všichni rozhodčí dohromady',
    text: (rounds, scored, judges) =>
      `Celkem ${count(rounds)} kol z celkem ${count(scored)} zápasů, které došly na body; počet rozhodčích, kteří je bodovali: ${count(judges)}. Náš AI rozhodčí se z většiny těchto kol učil, takže jeho číslo je tu trochu nadsazené: férový test je na jeho vlastní stránce.`,
    /** Each one ends a sentence that starts with a percentage: "86.4% of the time, ...". */
    facts: {
      peers: 'kol dají dva oficiální rozhodčí stejnému bojovníkovi',
      ai: 'kol dá náš AI rozhodčí stejnému bojovníkovi jako oficiální rozhodčí',
      alone: 'kol boduje rozhodčí sám proti dalším dvěma',
    },
  },
  table: {
    title: 'Rozhodčí po rozhodčím',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough) =>
      `Rozhodčí s ${enough} a více zápasy, od nejvytíženějšího. Není to žebříček toho, kdo boduje nejlíp: shodnout se s ostatními není totéž co mít pravdu a rozhodčí, kteří dostávají víc těsných zápasů, se budou rozcházet častěji. Rozdíl jednoho dvou bodů je šum.`,
    /** Column headers. */
    columns: {
      judge: 'Rozhodčí',
      peers: 'Stejně jako ostatní rozhodčí',
      ai: 'Stejně jako náš AI rozhodčí',
      alone: 'Osamoceně',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored, from, to) => `${fights(scored)}, ${from === to ? from : `${from}–${to}`}`,
    more: (judges, enough) =>
      `Dalších rozhodčích s méně než ${enough} zápasy: ${count(judges)}. Při tak malém počtu čísla skáčou náhodou, takže v tabulce nejsou.`,
  },
  judge: {
    metaTitle: (name) => `${name}: rozhodčí UFC v číslech`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name, scored, peers, ai) =>
      `${name}: ${fights(scored)} UFC na kartě. Stejný vítěz kola jako u jiného oficiálního rozhodčího v ${peers} případů, jako u našeho AI rozhodčího v ${ai}.`,
    all: 'Všichni rozhodčí',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored, rounds, from, to) =>
      `Oficiální rozhodčí: ${fights(scored)} UFC s rozhodnutím na body, celkem ${count(rounds)} kol, ${from === to ? `v roce ${from}` : `v letech ${from}–${to}`}.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name) => `${name} v číslech`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: 'kol dává stejnému bojovníkovi jako jiný oficiální rozhodčí',
      ai: 'kol dává stejnému bojovníkovi jako náš AI rozhodčí',
      alone: 'kol boduje jinak než oba další rozhodčí',
    },
    /** The same percentage for every judge together. */
    allJudges: (share) => `Všichni rozhodčí: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'Při tak malém počtu zápasů tahle čísla skáčou náhodou: jediné kolo s nimi pohne o několik bodů. <link>Jak funguje náš AI rozhodčí</link>',
      enough:
        'Shodnout se s ostatními není totéž co mít pravdu a rozhodčí, který dostává víc těsných zápasů, se bude rozcházet častěji. <link>Jak funguje náš AI rozhodčí</link>',
    },
    split: {
      title: 'Když se karty rozešly',
      none: 'Na kartách, které od tohoto rozhodčího máme, není žádné dělené ani většinové rozhodnutí.',
      text: 'Dělená a většinová rozhodnutí, kde tři karty neurčily stejného vítěze.',
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (scored, had) =>
        `${fights(scored)}. Na kartě: ${list(
          [
            had.winner > 0 && `vítěz vepředu ${had.winner}×`,
            had.loser > 0 && `poražený vepředu ${had.loser}×`,
            had.draw > 0 && `remíza ${had.draw}×`,
          ].filter((part) => part !== false),
        )}.`,
      /** The label of the list, for screen readers. */
      label: 'Rozdělené karty',
      recent: (shown) => `Posledních ${shown}.`,
      beat: (winner, loser) => `${winner} poráží ${loser}`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how, event, day) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: { winner: 'Vítěz vepředu', loser: 'Poražený vepředu', draw: 'Remíza' },
    },
  },
};
