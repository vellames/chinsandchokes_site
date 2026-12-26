import { plural } from '@/core/format';
import type { Messages } from '..';

const count = (n: number, one: string, many: string) =>
  `${n} ${plural('nl', n, { one, other: many })}`;

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'Thema',
    system: 'Systeem',
    light: 'Licht',
    dark: 'Donker',
    lightTheme: 'Licht thema',
    darkTheme: 'Donker thema',
  },
  language: 'Taal',
  error: {
    kicker: 'Er ging iets mis',
    title: 'De scheids grijpt in',
    text: 'We konden deze pagina niet laden. Probeer het zo nog eens.',
    retry: 'Opnieuw proberen',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak: number, when: string) => `Piek ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right: boolean, name: string, points: number) =>
      `${right ? 'Goed' : 'Deze keer niet'}. De piek van ${name} lag ${count(points, 'punt', 'punten')} hoger.`,
    sideBySide: 'Bekijk ze naast elkaar',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name: string) =>
      `Elo van ${name} na elk gevecht. Gebruik de pijltjestoetsen naar links en rechts om het gevecht voor gevecht te lezen.`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point: {
      day: string;
      result: string;
      opponent: string;
      elo: number;
      change: string;
    }) =>
      `${point.day}: ${point.result} tegen ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Win vs. Islam Makhachev". */
    versus: (result: string, opponent: string) => `${result} tegen ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo: number) => `Elo ${elo} die avond`,
    /** Next to the change of the night: "+12 to Elo 1650". */
    toElo: (elo: number) => `naar Elo ${elo}`,
    roundByRound: 'Ronde voor ronde',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Gewonnen',
    lostOrDrew: 'Verloren of gelijk',
    titleWon: 'Titelgevecht gewonnen',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Toon',
    /** What a screen reader says of a button: "UFC, 12 fights". */
    option: (label: string, total: number) =>
      `${label}, ${total.toLocaleString('nl')} ${plural('nl', total, { one: 'gevecht', other: 'gevechten' })}`,
  },
  roundExplorer: {
    choose: 'Kies een ronde',
    round: (number: number) => `Ronde ${number}`,
    /** The tab itself: as short as it gets. */
    tab: (number: number) => `R${number}`,
  },
  daily: {
    title: 'Wie is de vechter?',
    intro:
      'Zes pogingen. Limoengroen betekent dat het klopt. Een pijl zegt of het antwoord hoger of lager is.',
    /** The title once it is over. */
    solved: (guesses: number) =>
      `Geraden in ${['één keer', 'twee keer', 'drie keer', 'vier keer', 'vijf keer', 'zes keer'][guesses - 1] ?? `${guesses} keer`}`,
    lost: (name: string) => `Het was ${name}`,
    /** What a screen reader says of the blurred drawing. */
    picture: 'Een wazige tekening van de vechter van de dag',
    sharper: 'De tekening wordt na elke poging scherper.',
    field: 'Noem een vechter',
    submit: 'Raad',
    left: (guesses: number) => `Nog ${count(guesses, 'poging', 'pogingen')}`,
    unknown: (name: string) => `Geen vechter die “${name}” heet. Kies er een uit de lijst.`,
    repeated: (name: string) => `${name} heb je al geprobeerd.`,
    failed: 'Dat is niet gelukt. Probeer het opnieuw.',
    /** The name of the list, for screen readers. */
    yourGuesses: 'Jouw pogingen',
    guess: (number: number) => `Poging ${number}`,
    /** Read aloud in a square: which way the answer is. */
    higher: 'het antwoord is hoger',
    lower: 'het antwoord is lager',
    right: 'goed',
    wrong: 'fout',
    seeFights: 'Bekijk alle gevechten',
    card: 'Jouw kaart om te delen. De naam staat er niet op.',
    share: 'Deel je kaart',
    copied: 'Kaart gekopieerd',
    /** The first line of the shared card: "Fighter of the day, Dec 25, 2026: 4/6". `score` is "4" or "X". */
    shared: (day: string, score: string) => `Vechter van de dag, ${day}: ${score}/6`,
    next: (hours: number, minutes: number) => `Volgende vechter over ${hours} u ${minutes} min`,
    run: 'Jouw reeks',
    inARow: 'Dagen op rij',
    solvedOf: 'Geraden',
    ofPlayed: (solved: number, played: number) => `${solved} van ${played}`,
    best: 'Beste',
    guesses: (total: number) => count(total, 'poging', 'pogingen'),
    note: 'Alleen in deze browser bewaard. Geen account. Elke dag om middernacht ET een nieuwe vechter.',
  },
  shareBar: {
    send: 'Stuur naar een vriend',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Link gekopieerd',
  },
};
