import type { Messages } from '..';

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'Tema',
    system: 'Sistema',
    light: 'Chiaro',
    dark: 'Scuro',
    lightTheme: 'Tema chiaro',
    darkTheme: 'Tema scuro',
  },
  language: 'Lingua',
  error: {
    kicker: 'Qualcosa è andato storto',
    title: 'Si riparte in piedi',
    text: 'Non siamo riusciti a caricare questa pagina. Riprova tra un attimo.',
    retry: 'Riprova',
  },
  peakQuestion: {
    peak: (peak: number, when: string) => `Picco ${peak}, ${when}`,
    verdict: (right: boolean, name: string, points: number) =>
      `${right ? 'Esatto' : 'Non stavolta'}. Il picco di ${name} è più alto di ${points} ${points === 1 ? 'punto' : 'punti'}.`,
    sideBySide: 'Vedi il confronto',
  },
  eloChart: {
    label: (name: string) =>
      `Elo di ${name} dopo ogni incontro. Usa le frecce sinistra e destra per leggerlo incontro per incontro.`,
    announce: (point: {
      day: string;
      result: string;
      opponent: string;
      elo: number;
      change: string;
    }) =>
      `${point.day}: ${point.result} contro ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    versus: (result: string, opponent: string) => `${result} vs. ${opponent}`,
    opponentElo: (elo: number) => `Elo ${elo} quella sera`,
    /** Next to the change of the night: "+12 per un Elo di 1650". */
    toElo: (elo: number) => `per un Elo di ${elo}`,
    roundByRound: 'Round per round',
    won: 'Vittoria',
    lostOrDrew: 'Sconfitta o pareggio',
    titleWon: 'Titolo vinto',
  },
  careerFilter: {
    show: 'Mostra',
    option: (label: string, count: number) =>
      `${label}, ${count.toLocaleString('it')} ${count === 1 ? 'incontro' : 'incontri'}`,
  },
  roundExplorer: {
    choose: 'Scegli un round',
    round: (number: number) => `Round ${number}`,
    tab: (number: number) => `R${number}`,
  },
  daily: {
    title: 'Chi è il fighter?',
    intro:
      'Sei tentativi. Lime vuol dire che ci hai preso. La freccia dice se la risposta è più alta o più bassa.',
    solved: (guesses) =>
      `Indovinato in ${['uno', 'due', 'tre', 'quattro', 'cinque', 'sei'][guesses - 1] ?? guesses}`,
    lost: (name) => `Era ${name}`,
    picture: 'Il disegno sfocato del fighter del giorno',
    sharper: 'Il disegno diventa più nitido dopo ogni tentativo.',
    field: 'Scrivi un nome',
    submit: 'Prova',
    left: (guesses) => (guesses === 1 ? 'Resta 1 tentativo' : `Restano ${guesses} tentativi`),
    unknown: (name) => `Nessun fighter di nome “${name}”. Scegline uno dalla lista.`,
    repeated: (name) => `Hai già provato ${name}.`,
    failed: 'Il tentativo non è partito. Riprova.',
    yourGuesses: 'I tuoi tentativi',
    guess: (number) => `Tentativo ${number}`,
    higher: 'la risposta è più alta',
    lower: 'la risposta è più bassa',
    right: 'giusto',
    wrong: 'sbagliato',
    seeFights: 'Vedi tutti gli incontri',
    card: 'La tua scheda da condividere. Non svela il nome.',
    share: 'Condividi la scheda',
    copied: 'Scheda copiata',
    shared: (day, score) => `Fighter del giorno, ${day}: ${score}/6`,
    next: (hours, minutes) => `Prossimo fighter tra ${hours} h ${minutes} min`,
    run: 'La tua serie',
    inARow: 'Giorni di fila',
    solvedOf: 'Indovinati',
    ofPlayed: (solved, played) => `${solved} su ${played}`,
    best: 'Migliore',
    guesses: (count) => `${count} ${count === 1 ? 'tentativo' : 'tentativi'}`,
    note: 'Resta solo in questo browser. Nessun account. Un nome nuovo ogni giorno a mezzanotte di New York.',
  },
  shareBar: {
    send: 'Manda a un amico',
    copied: 'Link copiato',
  },
};
