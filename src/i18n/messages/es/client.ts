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
  daily: {
    title: '¿Quién es el peleador?',
    intro:
      'Seis intentos. Lima quiere decir que acertaste. La flecha dice si la respuesta es mayor o menor.',
    solved: (guesses) =>
      `Acertaste en ${['uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis'][guesses - 1] ?? guesses}`,
    lost: (name) => `Era ${name}`,
    picture: 'El dibujo borroso del peleador del día',
    sharper: 'El dibujo se ve más nítido después de cada intento.',
    field: 'Di un nombre',
    submit: 'Probar',
    left: (guesses) => (guesses === 1 ? 'Queda 1 intento' : `Quedan ${guesses} intentos`),
    unknown: (name) => `No encontramos “${name}”. Elige un nombre de la lista.`,
    repeated: (name) => `Ya probaste con ${name}.`,
    failed: 'El intento no se envió. Prueba otra vez.',
    yourGuesses: 'Tus intentos',
    guess: (number) => `Intento ${number}`,
    higher: 'la respuesta es mayor',
    lower: 'la respuesta es menor',
    right: 'correcto',
    wrong: 'incorrecto',
    seeFights: 'Ver todas las peleas',
    card: 'Tu tarjeta para compartir. No revela el nombre.',
    share: 'Compartir la tarjeta',
    copied: 'Tarjeta copiada',
    shared: (day, score) => `Peleador del día, ${day}: ${score}/6`,
    next: (hours, minutes) => `Próximo peleador en ${hours} h ${minutes} min`,
    run: 'Tu racha',
    inARow: 'Días seguidos',
    solvedOf: 'Aciertos',
    ofPlayed: (solved, played) => `${solved} de ${played}`,
    best: 'Mejor',
    guesses: (count) => `${count} ${count === 1 ? 'intento' : 'intentos'}`,
    note: 'Se guarda solo en este navegador. Sin cuenta. Un nombre nuevo cada día a medianoche de Nueva York.',
  },
  shareBar: {
    send: 'Enviar a un amigo',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Enlace copiado',
  },
};
