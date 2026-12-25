import type { Messages } from '..';

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'Rankings de la UFC según el Elo: libra por libra y todas las divisiones',
    description:
      '¿Quién es de verdad el mejor? Nuestros propios rankings de la UFC, calculados con todos los resultados desde 1993: libra por libra y todas las divisiones.',
  },
  empty: {
    title: 'Los rankings vienen en camino',
    text: 'Las primeras listas llegan pronto.',
  },
  title: 'Rankings',
  intro:
    'Aquí nadie vota. Nuestros números salen solo de los resultados: quién le ganó a quién, y cómo.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day) => `Con peleas hasta el ${day}`,
  howEloWorks: 'Cómo funciona nuestro Elo',
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'En esta página',
  poundForPound: {
    title: 'Libra por libra',
    text: 'Los mejores peleadores, pesen lo que pesen. Hombres y mujeres nunca se enfrentan, así que hay una lista para cada grupo.',
    /** The label of the two buttons that pick the list. */
    list: 'Lista',
    men: 'Hombres',
    women: 'Mujeres',
    /** `name` is the list: "Men's pound for pound". */
    seeAll: (fighters, name) => `Ver todo (${fighters}): ${name}`,
  },
  divisions: {
    men: 'Divisiones masculinas',
    women: 'Divisiones femeninas',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top, day) =>
      `Top ${top} de cada una. Debajo de cada nombre está el puesto en el ranking de la propia UFC del ${day}, solo como referencia.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'Más rankings',
    leagues: { title: 'Más allá de la UFC', note: 'Lo mejor de PFL, KSW, Oktagon y Rizin.' },
    countries: {
      title: 'Por país',
      note: 'Quién tiene los mejores peleadores, hoy y en la historia.',
    },
    teams: { title: 'Por equipo', note: 'Los mejores gimnasios de hoy, y quién entrena ahí.' },
    eras: {
      title: 'Quién dominó cada división',
      note: 'Nuestro N.º 1 al cierre de cada año, junto a las peleas por el título.',
    },
    timeMachine: {
      title: 'El ranking en cualquier día',
      note: 'Elige un día desde 1993 y mira quién estaba arriba.',
    },
  },
  elo: {
    text: 'Si ganas, el número sube. Si le ganas a alguien fuerte, sube más. También cuenta cómo ganas, y cuánto tiempo llevas sin pelear.',
    link: 'Leer la explicación completa',
  },
  list: {
    /** `name` is the list: "Lightweight", "Men's pound for pound". */
    metaTitle: (name) => `Ranking de ${name.toLowerCase()} de la UFC según el Elo`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names, more) =>
      `Nuestro propio ranking, solo con resultados: ${names.join(', ')} y ${more} más.`,
    all: 'Todos los rankings',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters, day) =>
      `${fighters} peleadores, ordenados según nuestro Elo. Con peleas hasta el ${day}. <link>Cómo funciona</link>`,
    /** The label of the links to every other list. */
    lists: 'Rankings',
    official: (day) =>
      `El ranking UFC es el que la UFC publicó el ${day}. Lo mostramos como referencia; no cambia nuestros números.`,
  },
};
