import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('es');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: 'La UFC en números: cómo terminan las peleas, y nuestro Elo a prueba',
    description:
      'Cómo terminan las peleas de la UFC en cada división y cada año, y qué tan seguido ganó de verdad el peleador al que favorecía nuestro Elo.',
  },
  title: 'La UFC en números',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights, since) =>
    `Cómo terminan las peleas, y qué tan seguido ganó de verdad el peleador al que favorecía nuestro Elo.${since ? ` Con ${count(fights)} peleas desde ${since}.` : ''}`,
  empty: 'Los números aparecen aquí después de la primera carga de peleas.',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part) =>
    `${(100 * part).toLocaleString('es', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`,
  elo: {
    title: '¿Acierta nuestro Elo?',
    text: 'Antes de cada pelea, nuestro Elo le da al número más alto una probabilidad de ganar. Si dice 60%, ese peleador debería ganar más o menos 6 de cada 10 peleas. Esto es lo que pasó.',
    /** `share` is a percentage already written out: "64.2%". */
    favored: (share, fights) =>
      `El peleador al que favorecía ganó el ${share} de ${count(fights)} peleas.`,
    /** Column headers. */
    columns: {
      chance: 'Probabilidad que dio',
      fights: 'Peleas',
      said: 'Dijo',
      won: 'Ganó el favorito',
    },
    /** A range of chances, in percent. */
    band: (from, to) => (to === 100 ? `${from}% o más` : `${from}% a ${to}%`),
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights) =>
      `Solo peleas con ganador en las que los dos peleadores ya tenían más de ${nights} noches calificadas: antes de eso, un número dice poco. Cada probabilidad usa solo lo que había pasado hasta esa noche. Con pocas peleas en una fila, unos puntos de diferencia son suerte. Dice a quién favorece nuestro Elo, no quién va a ganar, y no es un consejo de apuestas. <link>Cómo funciona nuestro Elo</link>`,
  },
  divisions: {
    title: 'Cómo terminan las peleas en cada división',
    text: 'Entre los hombres, mientras más pesada la división, más peleas terminan por nocaut. Jueces quiere decir una decisión o un empate. Las pocas que quedan terminaron por descalificación.',
    /** Column header. */
    name: 'División',
  },
  years: {
    title: 'Cómo terminan las peleas, año por año',
    text: 'Los primeros años tuvieron pocas peleas y al principio no había jueces, así que sus números saltan mucho.',
    /** Column header. */
    name: 'Año',
  },
};
