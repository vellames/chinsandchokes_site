import type { Messages } from '..';

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Cada peleador en nuestro top ${top} de una división suma puntos: ${first} por el N.º 1, ${second} por el N.º 2, y así hasta 1 por el N.º ${top}.`;

const through = (day: string | null) => (day ? ` Con peleas hasta el ${day}.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `, con ${names.join(', ')}${more ? ' y más' : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: 'Todos los rankings',
  empty: {
    title: 'La tabla viene en camino',
    text: 'Aparece aquí después de la primera actualización del ranking.',
  },
  today: 'Hoy',
  /** After the number of a row. Must stay short. */
  points: 'puntos',
  /** A few names in a row. */
  names: (names) => names.join(', '),
  countries: {
    meta: {
      title: 'Rankings de la UFC por país: hoy y en la historia',
      description:
        '¿Qué país tiene los mejores peleadores de la UFC? Todos los países ordenados según nuestro Elo, hoy y en la historia de la UFC.',
    },
    title: 'Rankings por país',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day) =>
      `Qué país tiene los mejores peleadores de la UFC, hoy y en la historia. Abre uno para ver a sus peleadores.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count, top, name, rank, division) =>
      `${count} en el top ${top}. Mejor: ${name}, N.º ${rank} en ${division.toLowerCase()}`,
    ever: {
      title: 'En la historia',
      text: (men, women) =>
        `Cuántos de los ${men} mejores hombres y las ${women} mejores mujeres de la historia de la UFC tiene cada país, según el Elo más alto que alcanzaron.`,
      /** After the number of a row. Must stay short. */
      unit: 'entre los mejores',
    },
    note: 'Inglaterra, Escocia, Gales e Irlanda del Norte cuentan como Reino Unido, porque nuestros datos no siempre los distinguen. El país es el que cada peleador tiene registrado hoy.',
    all: 'Todos los países',
  },
  country: {
    metaTitle: (country) => `${country}: mejores peleadores de la UFC, hoy y en la historia`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country, names, more) =>
      `Los peleadores de la UFC de ${country} según nuestro Elo, hoy y en la historia${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'Equipos de MMA ordenados por sus peleadores en la UFC',
      description:
        '¿Qué gimnasio tiene hoy los mejores peleadores de la UFC? Todos los equipos ordenados según nuestro Elo, con una página para cada uno.',
    },
    title: 'Rankings por equipo',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day) =>
      `Qué gimnasio tiene hoy los mejores peleadores de la UFC. Abre uno para ver quién entrena ahí.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top, first, second, least) =>
      `${earns(top, first, second)} Un equipo necesita al menos ${least} de ellos para estar aquí.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count, top, names, more) =>
      `${count} en el top ${top}: ${names.join(', ')}${more > 0 ? ` y ${more} más` : ''}`,
    noAllTime:
      'No hay tabla histórica: en muchas peleas viejas no sabemos dónde entrenaba el peleador, así que no sería justa. Abre un equipo para ver su récord en las peleas que sí conocemos.',
    all: 'Todos los equipos con tres peleadores o más',
  },
  team: {
    metaTitle: (team) => `${team}: récord en la UFC, peleadores y peleas`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team, names, more) =>
      `Cómo le va a ${team} en la UFC: victorias, derrotas, peleas y peleadores según nuestro Elo${withNames(names, more)}.`,
  },
};
