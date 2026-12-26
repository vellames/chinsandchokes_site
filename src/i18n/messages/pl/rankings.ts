import type { Messages } from '..';

/** A division inside a sentence: "waga lekka", but "P4P mężczyzn" stays as it is. */
const lower = (text: string) =>
  /^[A-ZĆŁŚŹŻ][a-ząćęłńóśźż]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'Rankingi UFC według Elo: P4P i wszystkie kategorie',
    description:
      'Kto naprawdę jest najlepszy? Nasze własne rankingi UFC, wyliczone z każdego wyniku od 1993 roku: P4P i wszystkie kategorie.',
  },
  empty: { title: 'Rankingi są w drodze', text: 'Pierwsze listy pojawią się tu wkrótce.' },
  title: 'Rankingi',
  intro: 'Tu nikt nie głosuje. Nasze liczby biorą się tylko z wyników: kto kogo pokonał i jak.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day) => `Stan po walkach do: ${day}`,
  howEloWorks: 'Jak działa nasze Elo',
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'Na tej stronie',
  poundForPound: {
    title: 'P4P: bez podziału na kategorie',
    text: 'Najlepsi zawodnicy bez względu na to, ile ważą. Kobiety i mężczyźni nigdy ze sobą nie walczą, więc mają osobne listy.',
    /** The label of the two buttons that pick the list. */
    list: 'Lista',
    men: 'Mężczyźni',
    women: 'Kobiety',
    /** `name` is the list: "Men's pound for pound". */
    seeAll: (fighters, name) => `Zobacz całą listę (${fighters}): ${name}`,
  },
  divisions: {
    men: 'Kategorie mężczyzn',
    women: 'Kategorie kobiet',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top, day) =>
      `Top ${top} każdej kategorii. Pod każdym nazwiskiem jest miejsce we własnym rankingu UFC (stan na: ${day}), tylko dla porównania.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'Więcej rankingów',
    leagues: { title: 'Poza UFC', note: 'Najlepsi w PFL, KSW, Oktagon i Rizin.' },
    countries: {
      title: 'Według krajów',
      note: 'Kto ma najlepszych zawodników, dziś i w historii.',
    },
    teams: { title: 'Według klubów', note: 'Najlepsze kluby w tej chwili i kto w nich trenuje.' },
    eras: {
      title: 'Kto rządził w każdej kategorii',
      note: 'Nasz nr 1 na koniec każdego roku, obok walk o pas.',
    },
    timeMachine: {
      title: 'Ranking z dowolnego dnia',
      note: 'Wybierz dzień od 1993 roku i zobacz, kto był na szczycie.',
    },
  },
  elo: {
    text: 'Wygrywasz, to liczba rośnie. Pokonasz kogoś mocnego, to rośnie bardziej. Liczy się też to, jak wygrywasz i jak długo cię nie było.',
    link: 'Przeczytaj pełne wyjaśnienie',
  },
  list: {
    /** `name` is the list: "Lightweight", "Men's pound for pound". */
    metaTitle: (name) => `Ranking UFC według Elo: ${lower(name)}`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names, more) =>
      `Nasz własny ranking, wyłącznie z wyników: ${names.join(', ')} i jeszcze ${more}.`,
    all: 'Wszystkie rankingi',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters, day) =>
      `Zawodników na liście: ${fighters}, w kolejności naszego Elo. Stan po walkach do: ${day}. <link>Jak to działa</link>`,
    /** The label of the links to every other list. */
    lists: 'Rankingi',
    official: (day) =>
      `Ranking UFC to ten, który UFC opublikowało w dniu: ${day}. Pokazujemy go dla porównania; nie zmienia naszych liczb.`,
  },
};
