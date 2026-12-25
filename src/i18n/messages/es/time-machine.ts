import type { Messages } from '..';

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'Máquina del tiempo del ranking de la UFC: cualquier día desde 1993',
    description:
      'Elige un día y una división: quién lideraba nuestro Elo, solo con los resultados hasta ese día, y dónde está hoy.',
  },
  empty: 'La máquina del tiempo arranca después de la primera importación.',
  kicker: (division) => `Máquina del tiempo · ${division}`,
  title: (day) => `El ranking el ${day}`,
  lead: (first, points, second) =>
    points === 0
      ? `${first} y ${second} compartían el Elo más alto.`
      : `${first} era n.º 1, ${points} ${points === 1 ? 'punto' : 'puntos'} por delante de ${second}.`,
  alone: (first) => `En la lista solo estaba ${first}.`,
  future: (names, count) =>
    count === 1
      ? `Justo detrás, ${names}: un futuro n.º 1.`
      : `Justo detrás, ${names}: futuros n.º 1.`,
  moved: (first, last) =>
    `Nuestras peleas van del ${first} al ${last}. Este es el día más cercano que tenemos.`,
  bar: {
    title: 'Nuestro n.º 1 en esta fecha, año por año',
    run: (name, from, to) => (from === to ? `${name}, ${from}` : `${name}, de ${from} a ${to}`),
  },
  days: {
    label: 'Elige un día',
    before: 'Mes anterior',
    after: 'Mes siguiente',
    any: 'Tu cumpleaños, o cualquier día',
    go: 'Ir',
  },
  divisions: 'Divisiones',
  list: {
    title: (division) => `${division}, ese día`,
    columns: 'Elo de ese día y puesto de hoy',
    none: 'Nadie había peleado en este peso en los 18 meses anteriores a ese día.',
    rank: (rank) => `N.º ${rank}`,
    moved: (places) =>
      places === 0 ? 'Mismo puesto' : places > 0 ? `Subió ${places}` : `Bajó ${-places}`,
    retired: 'Ya no pelea',
    unranked: 'Fuera del ranking',
    lastFought: (month) => `Última pelea: ${month}`,
  },
  note: (ranked) =>
    `La última columna dice dónde está cada nombre en nuestro ranking de hoy. La lista cuenta a quienes habían peleado en los 18 meses anteriores a ese día, solo con los resultados conocidos hasta entonces: ${ranked} ${ranked === 1 ? 'nombre' : 'nombres'} en este peso.`,
};
