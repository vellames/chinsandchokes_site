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
    dark: 'Oscuro',
    lightTheme: 'Tema claro',
    darkTheme: 'Tema oscuro',
  },
  language: 'Idioma',
  error: {
    kicker: 'Algo salió mal',
    title: 'Pausa del réferi',
    text: 'No pudimos cargar esta página. Intenta de nuevo en un momento.',
    retry: 'Intentar de nuevo',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak, when) => `Pico de ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right, name, points) =>
      `${right ? 'Correcto' : 'Esta vez no'}. El pico de ${name} fue ${points} ${points === 1 ? 'punto' : 'puntos'} más alto.`,
    sideBySide: 'Verlos lado a lado',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name) =>
      `Elo de ${name} después de cada pelea. Usa las flechas izquierda y derecha para leerlo pelea por pelea.`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point) =>
      `${point.day}: ${point.result} contra ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Win vs. Islam Makhachev". */
    versus: (result, opponent) => `${result} vs. ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo) => `Elo ${elo} esa noche`,
    /** Next to the change of the night: "+12 to Elo 1650". */
    toElo: (elo) => `a Elo ${elo}`,
    roundByRound: 'Round por round',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Ganó',
    lostOrDrew: 'Perdió o empató',
    titleWon: 'Ganó por el título',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Mostrar',
    /** What a screen reader says of a button: "UFC, 12 fights". */
    option: (label, count) =>
      `${label}, ${count.toLocaleString('es')} ${count === 1 ? 'pelea' : 'peleas'}`,
  },
  roundExplorer: {
    choose: 'Elige un round',
    round: (number) => `Round ${number}`,
    /** The tab itself: as short as it gets. */
    tab: (number) => `R${number}`,
  },
  shareBar: {
    send: 'Enviar a un amigo',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Enlace copiado',
  },
};
