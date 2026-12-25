import type { Messages } from '..';
import { formatNumber } from '@/core/format';

const number = (value: number) => formatNumber(value, 'es');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: '¿Quién es el mejor fuera de la UFC? Rankings de PFL, KSW, Oktagon y Rizin',
    description:
      'Nuestros propios rankings de PFL, KSW, Oktagon y Rizin, división por división, solo con resultados.',
  },
  empty: { title: 'Los rankings vienen en camino', text: 'Las primeras listas llegan pronto.' },
  /** The way back to the UFC rankings. */
  ufc: 'Rankings de la UFC',
  title: 'Más allá de la UFC',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day: string) =>
    `¿Quién es el mejor en PFL, KSW, Oktagon y Rizin? El mismo Elo de nuestros rankings de la UFC, solo con resultados. Peleas hasta el ${day}.`,
  /** The label of the links to each promotion. */
  promotions: 'Promotoras',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent: number, fights: number, since: number) =>
    `Desde ${since}, el favorito de nuestro Elo ganó el ${percent}\u00a0% de ${number(fights)} peleas.`,
  /** The title of the list of leaders. */
  leaders: (name: string) => `N.º 1 de cada división de ${name}`,
  seeAll: (name: string) => `Ver los rankings de ${name}`,
  how: {
    title: 'Quién entra',
    who: 'Hacen falta dos peleas en la promotora, la última en los últimos 18 meses, y ninguna pelea posterior en otro sitio que conozcamos. Una división necesita cinco nombres así.',
    missing:
      'Probamos los números con peleas pasadas, usando solo lo que había ocurrido antes de cada una. Quien acaba de retirarse o de cambiar de promotora todavía puede aparecer.',
    link: 'Cómo funciona nuestro Elo',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name: string) => `Rankings de ${name} según el Elo`,
    metaDescription: (name: string, divisions: number) =>
      `Lo mejor de ${name} en ${divisions} divisiones, según nuestro Elo: solo con resultados y con el margen de cada número.`,
    all: 'Todas las promotoras',
    title: (name: string) => `Rankings de ${name}`,
    intro: (name: string, day: string) =>
      `El top 10 de cada división según nuestro Elo. Cuenta todas las peleas profesionales que conocemos, no solo las de ${name}. Peleas hasta el ${day}.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points: number) =>
      `El número debajo de cada Elo es su margen. Dos de cada tres veces, el nivel real debería estar dentro. Aquí suele ser de unos ±${points}, así que los vecinos de una lista muchas veces están en empate técnico.`,
    note: 'El récord cuenta solo las peleas en esta promotora. La página de quien peleó en la UFC muestra el Elo después de su última pelea allí, así que ese número puede ser distinto.',
  },
  table: {
    fighter: 'Peleador',
    elo: 'Nuestro Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record: string, day: string) => `${record} aquí, última pelea el ${day}`,
  },
};
