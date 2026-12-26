import { plural } from '@/core/format';
import type { Messages } from '..';

/** "1 próba", "2 próby", "5 prób". */
const tries = (n: number) =>
  `${n} ${plural('pl', n, { one: 'próba', few: 'próby', many: 'prób', other: 'prób' })}`;

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'Motyw',
    system: 'Systemowy',
    light: 'Jasny',
    dark: 'Ciemny',
    lightTheme: 'Jasny motyw',
    darkTheme: 'Ciemny motyw',
  },
  language: 'Język',
  error: {
    kicker: 'Coś poszło nie tak',
    title: 'Sędzia podnosi do stójki',
    text: 'Nie udało się wczytać tej strony. Spróbuj ponownie za chwilę.',
    retry: 'Spróbuj ponownie',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak, when) => `Szczyt ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right, name, points) =>
      `${right ? 'Dobrze' : 'Nie tym razem'}. ${name} ma szczyt wyższy o ${points} ${plural('pl', points, { one: 'punkt', few: 'punkty', many: 'punktów', other: 'punktów' })}.`,
    sideBySide: 'Zobacz ich liczby obok siebie',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name) =>
      `${name}: Elo po każdej walce. Strzałki w lewo i w prawo przechodzą od walki do walki.`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point) =>
      `${point.day}: ${point.result}, rywal: ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Win vs. Islam Makhachev". */
    versus: (result, opponent) => `${result} vs. ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo) => `Elo ${elo} tamtego wieczoru`,
    /** Next to the change of the night: "+12 to Elo 1650". */
    toElo: (elo) => `do Elo ${elo}`,
    roundByRound: 'Runda po rundzie',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Wygrana',
    lostOrDrew: 'Porażka lub remis',
    titleWon: 'Wygrana walka o pas',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Pokaż',
    /** What a screen reader says of a button: "UFC, 12 fights". */
    option: (label, count) =>
      `${label}, ${count.toLocaleString('pl')} ${plural('pl', count, { one: 'walka', few: 'walki', many: 'walk', other: 'walk' })}`,
  },
  roundExplorer: {
    choose: 'Wybierz rundę',
    round: (number) => `Runda ${number}`,
    /** The tab itself: as short as it gets. */
    tab: (number) => `R${number}`,
  },
  daily: {
    title: 'Kto to jest?',
    intro:
      'Sześć prób. Limonkowy kolor oznacza trafienie. Strzałka mówi, czy odpowiedź jest wyżej, czy niżej.',
    /** The title once it is over. */
    solved: (guesses) => `Trafione w ${guesses}. próbie`,
    lost: (name) => `To ${name}`,
    /** What a screen reader says of the blurred drawing. */
    picture: 'Rozmyty rysunek zawodnika dnia',
    sharper: 'Po każdej próbie rysunek robi się ostrzejszy.',
    field: 'Podaj nazwisko zawodnika',
    submit: 'Zgaduję',
    left: (guesses) =>
      plural('pl', guesses, {
        one: `Została ${guesses} próba`,
        few: `Zostały ${guesses} próby`,
        many: `Zostało ${guesses} prób`,
        other: `Zostało ${guesses} prób`,
      }),
    unknown: (name) => `Nie mamy zawodnika „${name}”. Wybierz kogoś z listy.`,
    repeated: (name) => `Ta odpowiedź już była: ${name}.`,
    failed: 'Nie udało się tego wysłać. Spróbuj ponownie.',
    /** The name of the list, for screen readers. */
    yourGuesses: 'Twoje próby',
    guess: (number) => `Próba ${number}`,
    /** Read aloud in a square: which way the answer is. */
    higher: 'odpowiedź jest wyżej',
    lower: 'odpowiedź jest niżej',
    right: 'dobrze',
    wrong: 'źle',
    seeFights: 'Zobacz wszystkie walki',
    card: 'Twoja karta do udostępnienia. Nie zdradza nazwiska.',
    share: 'Udostępnij swoją kartę',
    copied: 'Karta skopiowana',
    /** The first line of the shared card: "Fighter of the day, Dec 25, 2026: 4/6". `score` is "4" or "X". */
    shared: (day, score) => `Zawodnik dnia, ${day}: ${score}/6`,
    next: (hours, minutes) => `Następny zawodnik za ${hours} godz. ${minutes} min`,
    run: 'Twoja seria',
    inARow: 'Dni z rzędu',
    solvedOf: 'Odgadnięte',
    ofPlayed: (solved, played) => `${solved} z ${played}`,
    best: 'Najlepszy wynik',
    guesses: (count) => tries(count),
    note: 'Zapisane tylko w tej przeglądarce. Bez konta. Nowy zawodnik codziennie o północy czasu wschodnioamerykańskiego (ET).',
  },
  shareBar: {
    send: 'Wyślij znajomemu',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Link skopiowany',
  },
};
