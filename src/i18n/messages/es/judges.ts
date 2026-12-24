import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('es');
const fights = (n: number) => `${count(n)} ${n === 1 ? 'pelea' : 'peleas'}`;

/** "a", "a y b", "a, b y c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} y ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: 'Los jueces de la UFC en números: quién coincide con quién',
    description:
      'Qué tan seguido cada juez oficial de la UFC le da un round al mismo peleador que los otros jueces, y que nuestro juez de IA.',
  },
  title: 'Los jueces de la UFC en números',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    'Qué tan seguido cada juez oficial le da un round al mismo peleador que los jueces sentados a su lado, y que nuestro juez de IA. <link>Cómo funciona nuestro juez de IA</link>',
  empty: 'Los jueces aparecen aquí después de la primera carga de peleas con tarjetas.',
  field: {
    title: 'Todos los jueces juntos',
    text: (rounds, scored, judgeCount) =>
      `De ${count(rounds)} rounds de ${count(scored)} peleas que llegaron a las tarjetas, puntuados por ${count(judgeCount)} jueces. Nuestro juez de IA aprendió de la mayoría de estos rounds, así que su número aquí sale un poco alto: la prueba justa está en su propia página.`,
    /** Each one ends a sentence that starts with a percentage: "86.4% of the time, ...". */
    facts: {
      peers: 'de las veces, dos jueces oficiales le dan el round al mismo peleador',
      ai: 'de las veces, nuestro juez de IA se lo da al mismo peleador que un juez oficial',
      alone: 'de las veces, un juez queda solo contra los otros dos',
    },
  },
  table: {
    title: 'Juez por juez',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough) =>
      `Los jueces con ${enough} peleas o más, primero los que más trabajaron. Esto no es un ranking de quién juzga mejor: coincidir con los demás no es lo mismo que tener razón, y a quien le tocan más peleas cerradas le toca discrepar más. Uno o dos puntos de diferencia son ruido.`,
    /** Column headers. */
    columns: {
      judge: 'Juez',
      peers: 'Igual que otros jueces',
      ai: 'Igual que nuestro juez de IA',
      alone: 'Solo',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored, from, to) => `${fights(scored)}, ${from === to ? from : `${from} a ${to}`}`,
    more: (judgeCount, enough) =>
      `Otros ${count(judgeCount)} jueces puntuaron menos de ${enough} peleas. Con tan pocas, los números cambian por pura suerte, así que quedan fuera de la tabla.`,
  },
  judge: {
    metaTitle: (name) => `${name}: juez de la UFC en números`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name, scored, peers, ai) =>
      `${name} puntuó ${fights(scored)} de la UFC. Mismo ganador del round que otro juez oficial el ${peers} de las veces, y que nuestro juez de IA el ${ai}.`,
    all: 'Todos los jueces',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored, rounds, from, to) =>
      `Juez oficial en ${fights(scored)} de la UFC que llegaron a las tarjetas, ${count(rounds)} rounds en total, ${from === to ? `en ${from}` : `de ${from} a ${to}`}.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name) => `Los números de ${name}`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: 'de las veces, el mismo ganador del round que otro juez oficial',
      ai: 'de las veces, el mismo ganador del round que nuestro juez de IA',
      alone: 'de las veces, en solitario contra los otros dos jueces',
    },
    /** The same percentage for every judge together. */
    allJudges: (share) => `Todos los jueces: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'Con tan pocas peleas, estos números cambian por pura suerte: un round los mueve varios puntos. <link>Cómo funciona nuestro juez de IA</link>',
      enough:
        'Coincidir con los demás no es lo mismo que tener razón, y a quien le tocan más peleas cerradas le toca discrepar más. <link>Cómo funciona nuestro juez de IA</link>',
    },
    split: {
      title: 'Cuando las tarjetas se dividen',
      none: 'No hay decisiones divididas ni mayoritarias en las tarjetas que tenemos de este juez.',
      text: 'Decisiones divididas y mayoritarias, en las que las tres tarjetas no dieron al mismo ganador.',
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (scored, had) =>
        `${fights(scored)}. Su tarjeta tenía ${list(
          [
            had.winner > 0 && `adelante a quien ganó en ${had.winner}`,
            had.loser > 0 && `adelante a quien perdió en ${had.loser}`,
            had.draw > 0 && `un empate en ${had.draw}`,
          ].filter((part) => part !== false),
        )}.`,
      /** The label of the list, for screen readers. */
      label: 'Tarjetas divididas',
      recent: (shown) => (shown === 1 ? 'La más reciente.' : `Las ${shown} más recientes.`),
      beat: (winner, loser) => `${winner} venció a ${loser}`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how, event, day) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: { winner: 'Con quien ganó', loser: 'Con quien perdió', draw: 'Empate' },
    },
  },
};
