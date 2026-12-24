import type { Messages } from '..';

const points = (n: number) => `${n} ${n === 1 ? 'punto' : 'puntos'}`;
const years = (n: number) => `${n} ${n === 1 ? 'año' : 'años'}`;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: 'Eras de la UFC según el Elo: quién dominó cada división, año por año',
    description:
      'El N.º 1 de nuestro Elo al cierre de cada año, junto a quien había ganado la última pelea por el título. Mira quién estuvo más tiempo arriba en cada división de la UFC.',
  },
  kicker: 'Eras · el N.º 1 de nuestro Elo, año por año',
  title: '¿Quién dominó cada división?',
  legend: {
    no1: {
      term: 'Nuestro N.º 1',
      text: 'El Elo más alto de la división al cierre del año, entre quienes pelearon en los 18 meses anteriores.',
    },
    era: {
      term: 'Una era',
      text: (n) =>
        `El mismo N.º 1 durante ${years(n)} seguidos o más. En lima en la línea de tiempo.`,
    },
    none: {
      term: 'Sin era',
      text: (n) =>
        `Años en los que el N.º 1 cambió de manos antes de que alguien lo tuviera durante ${n}. En gris en la línea de tiempo.`,
    },
  },
  empty: 'Las eras aparecen aquí después de la primera actualización del ranking.',
  men: 'Hombres',
  women: 'Mujeres',
  /** Column headers of the list of divisions. */
  columns: { division: 'División', now: 'Nuestro N.º 1 hoy', longest: 'Era más larga' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year) => `Último año con peleas: ${year}`,
    fresh: (year) => `Desde ${year}`,
    streak: (n, since) => `${years(n)} seguidos, desde ${since}`,
  },
  longest: (n, from, to) => `${years(n)}, de ${from} a ${to}`,
  noEra: {
    title: 'Todavía sin era',
    text: (n) => `Nadie lo ha tenido durante ${years(n)}`,
  },
  note: 'Cada línea de tiempo empieza en el primer año en que la división tuvo peleas en nuestros datos. Elige una división para ver cada año, el Elo del N.º 1 y quién había ganado la última pelea por el título.',
  division: {
    /** `division` is the weight class: "Lightweight". */
    metaTitle: (division) =>
      `Eras de ${division.toLowerCase()} en la UFC: el N.º 1 de nuestro Elo, año por año`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 years in a row, 2018 to 2020"). */
    metaDescription: (division, longest) =>
      `Quién lideró la división de ${division.toLowerCase()} al cierre de cada año, junto a quien había ganado la última pelea por el título.${longest ? ` ${longest.name} tuvo la racha más larga arriba: ${longest.reign}.` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division) => `<eras>Eras</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: 'División',
    title: (division) => `¿Quién dominó en ${division.toLowerCase()}?`,
    /** The label of the list of eras, for screen readers. */
    eras: 'Las eras',
    /** The years of an era. Must stay short. */
    span: (from, to) => `${from} a ${to}`,
    asNo1: (n) => `${years(n)} como nuestro N.º 1`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo, lead) =>
      `Mejor Elo a fin de año: ${elo}${lead === null ? '' : ` · mayor ventaja: ${points(lead)}`}`,
    line: {
      title: 'Toda la historia en una línea',
      text: 'Un cuadro por año. La fila de arriba es nuestro N.º 1. La de abajo dice si ese mismo nombre también había ganado la última pelea por el título de la división.',
    },
    reigns: {
      title: 'Cada N.º 1, del más reciente al más antiguo',
      text: 'Una línea por nombre en vez de una por año. Abre una línea para ver cada año.',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed, compared) => `${agreed} de ${compared}`,
        text: 'años con pelea por el título registrada en los que nuestro N.º 1 también había ganado la última.',
      },
      lead: {
        figure: points,
        text: (first, second, year) =>
          `la mayor ventaja sobre nuestro N.º 2: ${first} sobre ${second}, ${year}.`,
      },
      names: {
        figure: (fighters) => `${fighters} ${fighters === 1 ? 'nombre' : 'nombres'}`,
        text: (year) => `en total, con algún año cerrado como nuestro N.º 1 desde ${year ?? ''}.`,
      },
    },
    notes: {
      no1: '<strong>Nuestro N.º 1.</strong> El Elo más alto justo después de la última pelea de cada quien, entre quienes tuvieron esa última pelea en esta división y no más de 18 meses antes del cierre del año. Quien ganó la pelea de título más reciente de la división sigue en ella, aunque después haya peleado en otra.',
      /** `<link>` goes to the page that explains our Elo. */
      title:
        '<strong>Última pelea por el título.</strong> Quien ganó la pelea por el título más reciente de la división, títulos interinos incluidos. No registramos cinturones que quedaron vacantes o fueron retirados, así que ese nombre puede ser de alguien que ya se había ido. <link>Cómo funciona nuestro Elo</link>',
    },
  },
};
