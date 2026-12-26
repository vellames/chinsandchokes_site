import { formatNumber } from '@/core/format';
import type { Messages } from '..';

const number = (value: number) => formatNumber(value, 'pl');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'Kto jest najlepszy poza UFC? Rankingi PFL, KSW, Oktagon i Rizin',
    description:
      'Nasze własne rankingi PFL, KSW, Oktagon i Rizin, kategoria po kategorii, wyłącznie z wyników.',
  },
  empty: { title: 'Rankingi są w drodze', text: 'Pierwsze listy pojawią się tu wkrótce.' },
  /** The way back to the UFC rankings. */
  ufc: 'Rankingi UFC',
  title: 'Poza UFC',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day) =>
    `Kto jest najlepszy w PFL, KSW, Oktagon i Rizin? To samo Elo co w naszych rankingach UFC, wyłącznie z wyników. Stan po walkach do: ${day}.`,
  /** The label of the links to each promotion. */
  promotions: 'Organizacje',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent, fights, since) =>
    `Od ${since} roku faworyt według naszego Elo wygrał ${percent}% z ${number(fights)} walk.`,
  /** The title of the list of leaders. */
  leaders: (name) => `Nr 1 każdej kategorii w ${name}`,
  seeAll: (name) => `Zobacz rankingi ${name}`,
  how: {
    title: 'Kto trafia na listę',
    who: 'Zawodnik potrzebuje dwóch walk w organizacji, w tym ostatniej w minionych 18 miesiącach, i nie może mieć żadnej znanej nam późniejszej walki gdzie indziej. Kategoria potrzebuje pięciu takich zawodników.',
    missing:
      'Sprawdziliśmy liczby na dawnych walkach, biorąc tylko to, co wydarzyło się przed każdą z nich. Ktoś, kto dopiero co zakończył karierę albo zmienił organizację, może wciąż być na liście.',
    link: 'Jak działa nasze Elo',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name) => `Rankingi ${name} według Elo`,
    metaDescription: (name, divisions) =>
      `Najlepsi w ${name}, liczba kategorii: ${divisions}, według naszego Elo: wyłącznie z wyników, z marginesem każdej liczby.`,
    all: 'Wszystkie organizacje',
    title: (name) => `Rankingi ${name}`,
    intro: (name, day) =>
      `Top 10 każdej kategorii według naszego Elo. Liczy się każda znana nam zawodowa walka, nie tylko te w ${name}. Stan po walkach do: ${day}.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points) =>
      `Liczba pod każdym Elo to jego margines. W dwóch przypadkach na trzy prawdziwy poziom powinien się w nim mieścić. Tutaj wynosi zwykle około ±${points}, więc sąsiedzi na liście są często zbyt blisko siebie, żeby dało się ich rozdzielić.`,
    note: 'Bilans liczy tylko walki w tej organizacji. Strona kogoś, kto walczył w UFC, pokazuje Elo po ostatniej walce w UFC, więc tamta liczba może być inna.',
  },
  table: {
    fighter: 'Zawodnik',
    elo: 'Nasze Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record, day) => `${record} tutaj, ostatnia walka: ${day}`,
  },
};
