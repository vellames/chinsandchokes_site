import { plural } from '@/core/format';
import type { Messages } from '..';

const points = (n: number) =>
  `${n} ${plural('pl', n, { one: 'punkt', few: 'punkty', many: 'punktów', other: 'punktów' })}`;

/** "3 lata", "5 lat", "1 rok". */
const years = (n: number) =>
  `${n} ${plural('pl', n, { one: 'rok', few: 'lata', many: 'lat', other: 'lat' })}`;

/** A division inside a sentence: "waga lekka", but "P4P mężczyzn" stays as it is. */
const lower = (text: string) =>
  /^[A-ZĆŁŚŹŻ][a-ząćęłńóśźż]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: 'Ery UFC według Elo: kto rządził w każdej kategorii, rok po roku',
    description:
      'Nr 1 naszego Elo na koniec każdego roku, a obok ten, kto miał wtedy na koncie ostatnią wygraną w walce o pas. Zobacz, kto najdłużej utrzymał się na szczycie w każdej kategorii UFC.',
  },
  kicker: 'Ery · nr 1 naszego Elo, rok po roku',
  title: 'Kto rządził w każdej kategorii?',
  legend: {
    no1: {
      term: 'Nasz nr 1',
      text: 'Najwyższe Elo w kategorii na koniec roku wśród tych, którzy walczyli w poprzednich 18 miesiącach.',
    },
    era: {
      term: 'Era',
      text: (count) =>
        `Ten sam nr 1 przez ${years(count)} z rzędu lub dłużej. Na osi czasu kolor limonkowy.`,
    },
    none: {
      term: 'Bez ery',
      text: (count) =>
        `Lata, w których nr 1 zmieniał się, zanim ktokolwiek utrzymał to miejsce przez ${years(count)}. Na osi czasu kolor szary.`,
    },
  },
  empty: 'Ery pojawią się tu po pierwszej aktualizacji rankingów.',
  men: 'Mężczyźni',
  women: 'Kobiety',
  /** Column headers of the list of divisions. */
  columns: { division: 'Kategoria', now: 'Nasz nr 1 teraz', longest: 'Najdłuższa era' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year) => `Ostatni rok z walkami: ${year}`,
    fresh: (year) => `Na czele od ${year} r.`,
    streak: (count, since) => `${years(count)} z rzędu, od ${since} r.`,
  },
  longest: (count, from, to) => `${years(count)}, ${from}–${to}`,
  noEra: {
    title: 'Jeszcze bez ery',
    text: (count) => `Nikt nie utrzymał pierwszego miejsca przez ${years(count)}`,
  },
  note: 'Oś czasu zaczyna się w pierwszym roku, z którego mamy w danych walki tej kategorii. Wybierz kategorię, żeby zobaczyć każdy rok, Elo naszego nr 1 i to, kto miał na koncie ostatnią wygraną w walce o pas.',
  division: {
    /** `division` is the weight class: "Lightweight". */
    metaTitle: (division) => `Ery UFC, ${lower(division)}: nr 1 naszego Elo rok po roku`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 years in a row, 2018 to 2020"). */
    metaDescription: (division, longest) =>
      `${division}: kto prowadził na koniec każdego roku i kto miał wtedy na koncie ostatnią wygraną w walce o pas.${longest ? ` Najdłużej na szczycie: ${longest.name} (${longest.reign}).` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division) => `<eras>Ery</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: 'Kategoria',
    title: (division) => `${division}: kto tu rządził?`,
    /** The label of the list of eras, for screen readers. */
    eras: 'Ery',
    /** The years of an era. Must stay short. */
    span: (from, to) => `${from}–${to}`,
    asNo1: (count) => `${years(count)} jako nasz nr 1`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo, lead) =>
      `Najlepsze Elo na koniec roku: ${elo}${lead === null ? '' : ` · największa przewaga: ${points(lead)}`}`,
    line: {
      title: 'Cała historia na jednej linii',
      text: 'Jeden kwadrat na rok. Górny rząd to nasz nr 1. Dolny mówi, czy ten sam zawodnik miał też na koncie ostatnią wygraną w walce o pas w tej kategorii.',
    },
    reigns: {
      title: 'Każdy nr 1, od najnowszego',
      text: 'Jeden wiersz na zawodnika zamiast jednego na rok. Otwórz wiersz, żeby zobaczyć każdy rok.',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed, compared) => `${agreed} z ${compared}`,
        text: 'lat z walką o pas w danych, w których nasz nr 1 miał też na koncie ostatnią wygraną w takiej walce.',
      },
      lead: {
        figure: points,
        text: (first, second, year) =>
          `to największa przewaga nad naszym nr 2: ${first} przed ${second}, ${year}.`,
      },
      names: {
        figure: (fighters) =>
          `${fighters} ${plural('pl', fighters, { one: 'zawodnik', few: 'zawodników', many: 'zawodników', other: 'zawodników' })}`,
        text: (year) =>
          `na liście tych, którzy kończyli rok jako nasz nr 1, licząc od ${year ?? ''} r.`,
      },
    },
    notes: {
      no1: '<strong>Nasz nr 1.</strong> Najwyższe Elo tuż po ostatniej walce każdego zawodnika, wśród tych, których ostatnia walka odbyła się w tej kategorii i nie wcześniej niż 18 miesięcy przed końcem roku. Kto wygrał ostatnią walkę o pas w kategorii, zostaje w niej, nawet po walce w innej kategorii.',
      /** `<link>` goes to the page that explains our Elo. */
      title:
        '<strong>Ostatnia walka o pas.</strong> Ten, kto wygrał najnowszą walkę o pas w kategorii, wliczając pasy tymczasowe. Nie śledzimy pasów zwakowanych ani odebranych, więc może to być ktoś, kto już odszedł z kategorii. <link>Jak działa nasze Elo</link>',
    },
  },
};
