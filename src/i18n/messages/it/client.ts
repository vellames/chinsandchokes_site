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
  shareBar: {
    send: 'Manda a un amico',
    copied: 'Link copiato',
  },
};
