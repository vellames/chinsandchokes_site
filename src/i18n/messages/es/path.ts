import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: 'El camino de la victoria: de un peleador de la UFC a cualquier otro',
    description:
      'A venció a B, que venció a C: la cadena de victorias más corta entre dos peleadores de la UFC. Matt Serra llega a Jon Jones en cuatro.',
  },
  kicker: 'El camino de la victoria',
  title: 'Quién venció a quien venció a…',
  intro: 'Elige dos nombres. Buscamos la cadena de victorias más corta de uno al otro.',
  found: {
    title: (from, to, steps) =>
      steps === 1 ? `${from} venció a ${to}` : `${from} venció a ${to}, en ${steps} pasos`,
    text: (steps, met) =>
      steps === 1
        ? 'Sin rodeos: esta ocurrió de verdad.'
        : `Una cadena de ${steps} victorias, una detrás de otra.${met ? '' : ' En este sitio nunca se enfrentaron.'}`,
  },
  none: {
    title: (from, to) => `No hay camino de ${from} a ${to}`,
    text: 'Seguimos cada victoria, y las victorias de quienes perdieron, y nunca llega.',
    reverse: 'Probar en el otro sentido',
  },
  form: { from: 'De', to: 'A', submit: 'Buscar el camino' },
  beat: 'venció a',
  where: (event, day) => `${event}, ${day}`,
  more: {
    title: 'Más caminos extraños',
    pair: (from, to) => `De ${from} a ${to}`,
    through: (names) => `Pasando por ${names}`,
    steps: (steps) => `${steps} ${steps === 1 ? 'paso' : 'pasos'}`,
    surprise: 'Sorpréndeme',
  },
  note: 'Siempre es el camino más corto, con los resultados oficiales de las peleas de este sitio. No todas las parejas tienen uno. Es un juego: no dice nada sobre quién ganaría.',
};
