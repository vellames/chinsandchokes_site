import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'Récords de la UFC según el Elo: mejores números y mayores sorpresas',
    description:
      'El Elo más alto que ha alcanzado un peleador de la UFC, y las victorias que nuestro Elo menos esperaba.',
  },
  title: 'Récords según el Elo',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'Los mejores números que ha alcanzado un peleador de la UFC, y las victorias que nuestro Elo menos esperaba. <link>Cómo funciona nuestro Elo</link>',
  empty: 'Los récords aparecen aquí después de la primera actualización del ranking.',
  upsets: {
    title: 'Las mayores sorpresas',
    text: 'La probabilidad es la que nuestro Elo le daba a quien ganó justo antes de la pelea. Los dos ya habían peleado al menos tres noches calificadas.',
    beat: (winner, loser) => `${winner} venció a ${loser}`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how, event, day) => `${how}. ${event}, ${day}`,
    percent: (value) => `${value}%`,
    /** Under the percentage. Must stay short. */
    chance: 'probabilidad',
  },
  peaks: {
    title: 'Los Elo más altos de la historia',
    text: 'El mejor número de cada peleador justo después de una pelea, usando solo lo que había pasado hasta esa noche.',
    after: (event, day) => `Después de ${event}, ${day}`,
  },
  years: {
    title: 'El mejor Elo de cada año',
    text: 'Entre todos los que pelearon ese año, el número más alto después de la última pelea del año.',
  },
};
