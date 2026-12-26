import { plural } from '@/core/format';
import type { Messages } from '..';

const count = (n: number, one: string, other: string) => `${n} ${plural('sv', n, { one, other })}`;

const GUESSES = ['ett', 'två', 'tre', 'fyra', 'fem', 'sex'];

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'Tema',
    system: 'System',
    light: 'Ljust',
    dark: 'Mörkt',
    lightTheme: 'Ljust tema',
    darkTheme: 'Mörkt tema',
  },
  language: 'Språk',
  error: {
    kicker: 'Något gick fel',
    title: 'Ringdomaren bröt',
    text: 'Vi kunde inte ladda den här sidan. Försök igen om en stund.',
    retry: 'Försök igen',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak, when) => `Topp ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right, name, points) =>
      `${right ? 'Rätt' : 'Inte den här gången'}. ${name} nådde ${count(points, 'poäng', 'poäng')} högre.`,
    sideBySide: 'Se dem sida vid sida',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name) =>
      `Elo för ${name} efter varje match. Använd vänster- och högerpilen för att läsa match för match.`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point) =>
      `${point.day}: ${point.result} mot ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Win vs. Islam Makhachev". */
    versus: (result, opponent) => `${result} mot ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo) => `Elo ${elo} den kvällen`,
    /** Next to the change of the night: "+12 to Elo 1650". */
    toElo: (elo) => `till Elo ${elo}`,
    roundByRound: 'Rond för rond',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Vinst',
    lostOrDrew: 'Förlust eller oavgjort',
    titleWon: 'Vunnen titelmatch',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Visa',
    /** What a screen reader says of a button: "UFC, 12 fights". */
    option: (label, n) =>
      `${label}, ${n.toLocaleString('sv')} ${plural('sv', n, { one: 'match', other: 'matcher' })}`,
  },
  roundExplorer: {
    choose: 'Välj en rond',
    round: (number) => `Rond ${number}`,
    /** The tab itself: as short as it gets. */
    tab: (number) => `R${number}`,
  },
  daily: {
    title: 'Vem är fightern?',
    intro:
      'Sex gissningar. Lime betyder att du prickade rätt. En pil visar om svaret är högre eller lägre.',
    /** The title once it is over. */
    solved: (guesses) =>
      `Rätt på ${GUESSES[guesses - 1] ?? guesses} ${plural('sv', guesses, { one: 'försök', other: 'försök' })}`,
    lost: (name) => `Det var ${name}`,
    /** What a screen reader says of the blurred drawing. */
    picture: 'En suddig teckning av dagens fighter',
    sharper: 'Teckningen blir skarpare efter varje gissning.',
    field: 'Skriv namnet på en fighter',
    submit: 'Gissa',
    left: (guesses) => `${count(guesses, 'gissning', 'gissningar')} kvar`,
    unknown: (name) => `Ingen fighter heter ”${name}”. Välj en i listan.`,
    repeated: (name) => `Du har redan testat ${name}.`,
    failed: 'Det gick inte fram. Försök igen.',
    /** The name of the list, for screen readers. */
    yourGuesses: 'Dina gissningar',
    guess: (number) => `Gissning ${number}`,
    /** Read aloud in a square: which way the answer is. */
    higher: 'svaret är högre',
    lower: 'svaret är lägre',
    right: 'rätt',
    wrong: 'fel',
    seeFights: 'Se alla matcher',
    card: 'Ditt kort att dela. Det avslöjar inte namnet.',
    share: 'Dela ditt kort',
    copied: 'Kortet kopierat',
    /** The first line of the shared card: "Fighter of the day, Dec 25, 2026: 4/6". `score` is "4" or "X". */
    shared: (day, score) => `Dagens fighter, ${day}: ${score}/6`,
    next: (hours, minutes) => `Nästa fighter om ${hours} tim ${minutes} min`,
    run: 'Din svit',
    inARow: 'Dagar i rad',
    solvedOf: 'Lösta',
    ofPlayed: (solved, played) => `${solved} av ${played}`,
    best: 'Bästa',
    guesses: (n) => count(n, 'gissning', 'gissningar'),
    note: 'Sparas bara i den här webbläsaren. Inget konto. En ny fighter varje dag vid midnatt ET.',
  },
  shareBar: {
    send: 'Skicka till en kompis',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Länken kopierad',
  },
};
