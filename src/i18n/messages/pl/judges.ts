import { formatNumber, plural } from '@/core/format';
import type { Messages } from '..';

const count = (n: number) => formatNumber(n, 'pl');
const fights = (n: number) =>
  `${count(n)} ${plural('pl', n, { one: 'walka', few: 'walki', many: 'walk', other: 'walk' })}`;
/** "1 walka zakończona", "3 walki zakończone", "5 walk zakończonych": the participle agrees with the count. */
const ended = (n: number) =>
  plural('pl', n, {
    one: 'zakończona',
    few: 'zakończone',
    many: 'zakończonych',
    other: 'zakończonych',
  });
const rounds = (n: number) =>
  `${count(n)} ${plural('pl', n, { one: 'runda', few: 'rundy', many: 'rund', other: 'rund' })}`;

/** "a", "a i b", "a, b i c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} i ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: 'Sędziowie UFC w liczbach: kto zgadza się z kim',
    description:
      'Jak często każdy oficjalny sędzia UFC daje rundę temu samemu zawodnikowi co pozostali sędziowie i co nasz sędzia AI.',
  },
  title: 'Sędziowie UFC w liczbach',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    'Jak często każdy oficjalny sędzia daje rundę temu samemu zawodnikowi co sędziowie siedzący obok i co nasz sędzia AI. <link>Jak działa nasz sędzia AI</link>',
  empty: 'Sędziowie pojawią się tu po pierwszym imporcie walk z kartami punktowymi.',
  field: {
    title: 'Wszyscy sędziowie razem',
    text: (roundCount, scored, judgeCount) =>
      `Dane: ${rounds(roundCount)}, ${fights(scored)} ${ended(scored)} na kartach punktowych, liczba sędziów: ${count(judgeCount)}. Nasz sędzia AI uczył się na większości tych rund, więc jego liczba jest tu trochę zawyżona: uczciwy test jest na jego własnej stronie.`,
    /** Each one ends a sentence that starts with a percentage: "86.4% of the time, ...". */
    facts: {
      peers: 'tak często dwóch oficjalnych sędziów daje rundę temu samemu zawodnikowi',
      ai: 'tak często nasz sędzia AI daje ją temu samemu zawodnikowi co oficjalny sędzia',
      alone: 'tak często sędzia zostaje sam przeciw dwóm pozostałym',
    },
  },
  table: {
    title: 'Sędzia po sędzi',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough) =>
      `Sędziowie z co najmniej ${enough} walkami, od najbardziej zapracowanych. To nie jest ranking tego, kto sędziuje najlepiej: zgadzać się z innymi to nie to samo co mieć rację, a sędziowie, którym trafia się więcej wyrównanych walk, częściej będą innego zdania. Punkt czy dwa różnicy to szum.`,
    /** Column headers. */
    columns: {
      judge: 'Sędzia',
      peers: 'Jak inni sędziowie',
      ai: 'Jak nasz sędzia AI',
      alone: 'Sam przeciw dwóm',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored, from, to) => `${fights(scored)}, ${from === to ? from : `${from}–${to}`}`,
    more: (judgeCount, enough) =>
      `Sędziowie z mniej niż ${enough} walkami: ${count(judgeCount)}. Przy tak małej liczbie wynikami rządzi przypadek, więc nie ma ich w tabeli.`,
  },
  judge: {
    metaTitle: (name) => `${name}: sędzia UFC w liczbach`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name, scored, peers, ai) =>
      `${name}, punktowane walki UFC: ${scored}. Ten sam zwycięzca rundy co u innego oficjalnego sędziego: ${peers} przypadków, co u naszego sędziego AI: ${ai}.`,
    all: 'Wszyscy sędziowie',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored, roundCount, from, to) =>
      `W roli oficjalnego sędziego: ${fights(scored)} UFC ${ended(scored)} na kartach punktowych, razem ${rounds(roundCount)}, ${from === to ? `w ${from} roku` : `w latach ${from}–${to}`}.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name) => `Liczby sędziego: ${name}`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: 'tak często ten sam zwycięzca rundy co u innego oficjalnego sędziego',
      ai: 'tak często ten sam zwycięzca rundy co u naszego sędziego AI',
      alone: 'tak często sam przeciw dwóm pozostałym sędziom',
    },
    /** The same percentage for every judge together. */
    allJudges: (share) => `Wszyscy sędziowie: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'Przy tak małej liczbie walk tymi liczbami rządzi przypadek: jedna runda przesuwa je o kilka punktów. <link>Jak działa nasz sędzia AI</link>',
      enough:
        'Zgadzać się z innymi to nie to samo co mieć rację, a sędzia, któremu trafia się więcej wyrównanych walk, częściej będzie innego zdania. <link>Jak działa nasz sędzia AI</link>',
    },
    split: {
      title: 'Gdy karty się różnią',
      none: 'Na kartach tego sędziego, które mamy, nie ma decyzji niejednogłośnej ani większościowej.',
      text: 'Decyzje niejednogłośne i większościowe, czyli takie, w których trzy karty nie wskazały tego samego zwycięzcy.',
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (scored, had) =>
        `${fights(scored)}. Na tej karcie: ${list(
          [
            had.winner > 0 && `prowadzenie zwycięzcy w ${had.winner}`,
            had.loser > 0 && `prowadzenie pokonanego w ${had.loser}`,
            had.draw > 0 && `remis w ${had.draw}`,
          ].filter((part) => part !== false),
        )}.`,
      /** The label of the list, for screen readers. */
      label: 'Karty przy podzielonych decyzjach',
      recent: (shown) => `Najnowsze (${shown}).`,
      beat: (winner, loser) => `${winner} pokonuje ${loser}`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how, event, day) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: {
        winner: 'Na karcie: zwycięzca',
        loser: 'Na karcie: pokonany',
        draw: 'Na karcie: remis',
      },
    },
  },
};
