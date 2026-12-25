import { formatNumber } from '@/core/format';
import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'Las peleas más cerradas de la historia de la UFC',
    description:
      'Las decisiones que más dividieron a los jueces, con quién vio ganar cada uno, round por round.',
  },
  title: 'Las peleas más cerradas de la historia',
  intro: (alike, split, rounds) => {
    const which = split === rounds ? `los ${rounds} rounds` : `${split} de ${rounds} rounds`;
    return alike === 1
      ? `Solo una pelea de nuestros datos dividió a los jueces en ${which}.`
      : `${alike} peleas de nuestros datos dividieron a los jueces en ${which}. Esta es la que dejó a nuestro juez de IA con menos certeza.`;
  },
  empty: 'Las peleas más cerradas aparecerán aquí después de la primera importación.',
  where: (result, event, day) => `${result}. ${event}, ${day}.`,
  rounds: 'Quién ganó cada round',
  roundByRound: 'Ver round por round',
  list: {
    rest: 'El resto de la lista',
    titles: 'Las peleas por el título más cerradas',
    of: (name) => `Las más cerradas: ${name}`,
    filter: 'Qué peleas',
    all: 'Todas las peleas',
    titleFights: 'Peleas por el título',
    byDivision: 'Por división',
    byYear: 'Por año',
    split: (split, rounds) => `${split} de ${rounds}`,
    splitNote: 'rounds dividieron a los jueces',
    sure: (percent) => `${percent}%`,
    sureNote: 'certeza de nuestro juez de IA',
    none: 'No hay ninguna pelea así con todas las tarjetas en nuestros datos.',
  },
  note: (total) =>
    `De ${formatNumber(total, 'es')} decisiones con la puntuación de cada juez por round y la de nuestro juez de IA. El orden es por el número de rounds en que los jueces vieron ganadores distintos y, después, por la duda de nuestro juez de IA. Cerrada no quiere decir equivocada.`,
};
