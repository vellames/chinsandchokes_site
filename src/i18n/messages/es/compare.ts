import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'Compara dos peleadores de la UFC',
    description:
      'Elige dos peleadores: a quién favorece nuestro Elo, los números lado a lado y los rivales que comparten.',
  },
  title: 'Compara dos peleadores',
  intro:
    'Mira a quién favorece nuestro Elo, los números lado a lado y qué pasó contra los rivales que comparten.',
  same: 'Es el mismo peleador dos veces. Elige a alguien más para uno de los lados.',
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name) => `¿Cuál “${name}”?`,
  none: (name) =>
    `Ningún peleador coincide con “${name}”. Revisa cómo se escribe, o prueba solo con el apellido.`,
  /** Under a list of choices that was cut. */
  notListed: '¿No está en la lista? Escribe el nombre completo.',
  topTwo: 'Nuestro N.º 1 contra nuestro N.º 2',
  versus: (a, b) => `${a} vs. ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a, b, favored) =>
        `${a} vs. ${b}: ${favored ? 'a quién favorece nuestro Elo' : 'lado a lado'}`,
      description: (a, b) =>
        `${a} vs. ${b}, lado a lado: Elo, récord, alcance, golpes, derribos y los rivales que comparten.`,
    },
    /** The text that goes with a shared link. */
    share: (a, b, favored) => `${a} vs. ${b}${favored ? ': ¿quién gana?' : ', lado a lado'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'En esta página',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'Cara a cara',
      /** Also the title of the section when they met once. */
      meetings: 'Ya se enfrentaron',
      shared: 'Rivales en común',
      latest: 'Últimas peleas',
      careers: 'Elo con los años',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times) => `Ya se enfrentaron ${times} veces`,
    eventDay: (event, day) => `${event}, ${day}`,
    gaps: {
      title: 'Dónde más se diferencian',
      text: 'Las mayores diferencias entre los dos, según los números de abajo.',
    },
    shared: {
      title: (opponents) =>
        opponents === 1 ? 'Un rival en común' : `${opponents} rivales en común`,
      /** A column header: the opponent both fought. */
      against: 'Contra',
    },
    careers: {
      title: 'Dos carreras en nuestro Elo',
      text: 'Nuestro Elo justo después de cada pelea.',
      /** The name of the chart, for screen readers. */
      chart: (a, b) => `Elo de ${a} y de ${b} después de cada pelea`,
    },
    chanceNote:
      'La probabilidad sale solo de nuestro Elo: quién le ganó a quién, y cómo. No sabe nada de estilos, lesiones, edad ni peleas aceptadas con poco aviso. En una prueba con peleas desde 2021, los favoritos a los que les dimos entre 60% y 70% ganaron el 66% de las veces. No es un consejo de apuestas.',
  },
};
