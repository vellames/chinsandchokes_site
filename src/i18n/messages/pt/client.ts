import type { Messages } from '..';

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'Tema',
    system: 'Sistema',
    light: 'Claro',
    dark: 'Escuro',
    lightTheme: 'Tema claro',
    darkTheme: 'Tema escuro',
  },
  language: 'Idioma',
  error: {
    kicker: 'Algo deu errado',
    title: 'O árbitro mandou levantar',
    text: 'Não conseguimos carregar esta página. Tente de novo daqui a pouco.',
    retry: 'Tentar de novo',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "depois do UFC 254, 24 de out. de 2020". */
    peak: (peak: number, when: string) => `Auge de ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right: boolean, name: string, points: number) =>
      `${right ? 'Acertou' : 'Não foi desta vez'}. O auge de ${name} foi ${points} ${points === 1 ? 'ponto' : 'pontos'} mais alto.`,
    sideBySide: 'Ver os dois lado a lado',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name: string) =>
      `Elo de ${name} depois de cada luta. Use as setas para a esquerda e para a direita para ler luta por luta.`,
    /** Read aloud for the picked fight. `result` ("Vitória"), `change` ("+12") and `day` come ready. */
    announce: (point: {
      day: string;
      result: string;
      opponent: string;
      elo: number;
      change: string;
    }) =>
      `${point.day}: ${point.result} contra ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Vitória x Islam Makhachev". */
    versus: (result: string, opponent: string) => `${result} x ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo: number) => `Elo ${elo} naquela noite`,
    /** Next to the change of the night: "+12, para Elo 1650". */
    toElo: (elo: number) => `para Elo ${elo}`,
    roundByRound: 'Round a round',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Venceu',
    lostOrDrew: 'Perdeu ou empatou',
    titleWon: 'Venceu pelo cinturão',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Mostrar',
    /** What a screen reader says of a button: "UFC, 12 lutas". */
    option: (label: string, count: number) =>
      `${label}, ${count.toLocaleString('pt-BR')} ${count === 1 ? 'luta' : 'lutas'}`,
  },
  roundExplorer: {
    choose: 'Escolha um round',
    round: (number: number) => `Round ${number}`,
    /** The tab itself: as short as it gets. */
    tab: (number: number) => `R${number}`,
  },
  shareBar: {
    send: 'Mandar para um amigo',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Link copiado',
  },
};
