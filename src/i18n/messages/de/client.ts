import { formatNumber, plural } from '@/core/format';
import type { Messages } from '..';

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'Design',
    system: 'System',
    light: 'Hell',
    dark: 'Dunkel',
    lightTheme: 'Helles Design',
    darkTheme: 'Dunkles Design',
  },
  language: 'Sprache',
  error: {
    kicker: 'Da ist etwas schiefgelaufen',
    title: 'Zurück in den Stand',
    text: 'Wir konnten diese Seite nicht laden. Versuch es gleich noch einmal.',
    retry: 'Noch einmal versuchen',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak, when) => `Höchstwert ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right, name, points) =>
      `${right ? 'Richtig' : 'Diesmal nicht'}. Höherer Höchstwert: ${name}, um ${points} ${plural('de', points, { one: 'Punkt', other: 'Punkte' })}.`,
    sideBySide: 'Beide nebeneinander ansehen',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name) =>
      `Elo nach jedem Kampf: ${name}. Mit den Pfeiltasten links und rechts liest du es Kampf für Kampf.`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point) =>
      `${point.day}: ${point.result} gegen ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Win vs. Islam Makhachev". */
    versus: (result, opponent) => `${result} vs. ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo) => `Elo ${elo} an dem Abend`,
    /** Next to the change of the night: "+12 to Elo 1650". */
    toElo: (elo) => `auf Elo ${elo}`,
    roundByRound: 'Runde für Runde',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Sieg',
    lostOrDrew: 'Niederlage oder Unentschieden',
    titleWon: 'Titelkampf gewonnen',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Anzeigen',
    /** What a screen reader says of a button: "UFC, 12 fights". */
    option: (label, count) =>
      `${label}, ${formatNumber(count, 'de')} ${plural('de', count, { one: 'Kampf', other: 'Kämpfe' })}`,
  },
  roundExplorer: {
    choose: 'Runde auswählen',
    round: (number) => `Runde ${number}`,
    /** The tab itself: as short as it gets. */
    tab: (number) => `R${number}`,
  },
  daily: {
    title: 'Wer ist das?',
    intro:
      'Sechs Versuche. Limettengrün heißt: richtig. Ein Pfeil zeigt, ob die Antwort höher oder niedriger liegt.',
    /** The title once it is over. */
    solved: (guesses) =>
      `Gelöst im ${['ersten', 'zweiten', 'dritten', 'vierten', 'fünften', 'sechsten'][guesses - 1] ?? `${guesses}.`} Versuch`,
    lost: (name) => `Gesucht war ${name}`,
    /** What a screen reader says of the blurred drawing. */
    picture: 'Eine unscharfe Zeichnung des Kämpfers des Tages',
    sharper: 'Die Zeichnung wird nach jedem Versuch schärfer.',
    field: 'Gib einen Kämpfer ein',
    submit: 'Raten',
    left: (guesses) =>
      `Noch ${guesses} ${plural('de', guesses, { one: 'Versuch', other: 'Versuche' })}`,
    unknown: (name) => `Kein Kämpfer heißt „${name}“. Wähl einen aus der Liste.`,
    repeated: (name) => `${name} hast du schon versucht.`,
    failed: 'Das hat nicht geklappt. Versuch es noch einmal.',
    /** The name of the list, for screen readers. */
    yourGuesses: 'Deine Versuche',
    guess: (number) => `Versuch ${number}`,
    /** Read aloud in a square: which way the answer is. */
    higher: 'die Antwort liegt höher',
    lower: 'die Antwort liegt niedriger',
    right: 'richtig',
    wrong: 'falsch',
    seeFights: 'Alle Kämpfe ansehen',
    card: 'Deine Karte zum Teilen. Sie verrät den Namen nicht.',
    share: 'Karte teilen',
    copied: 'Karte kopiert',
    /** The first line of the shared card: "Fighter of the day, Dec 25, 2026: 4/6". `score` is "4" or "X". */
    shared: (day, score) => `Kämpfer des Tages, ${day}: ${score}/6`,
    next: (hours, minutes) => `Nächster Kämpfer in ${hours} Std. ${minutes} Min.`,
    run: 'Deine Serie',
    inARow: 'Tage in Folge',
    solvedOf: 'Gelöst',
    ofPlayed: (solved, played) => `${solved} von ${played}`,
    best: 'Bestwert',
    guesses: (count) => `${count} ${plural('de', count, { one: 'Versuch', other: 'Versuche' })}`,
    note: 'Nur in diesem Browser gespeichert. Kein Konto. Jeden Tag um Mitternacht (US-Ostküstenzeit) ein neuer Kämpfer.',
  },
  shareBar: {
    send: 'An Freunde schicken',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Link kopiert',
  },
};
