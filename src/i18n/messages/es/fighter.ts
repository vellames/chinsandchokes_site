import type { Messages } from '..';

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name) => `${name}: récord, estadísticas y todas sus peleas`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name, record, fights) =>
      `${name}${record ? ` tiene récord profesional de ${record}` : ''}. ${fights} ${fights === 1 ? 'pelea' : 'peleas'} round por round, con las tarjetas oficiales y nuestro juez de IA.`,
  },
  /** The main button. */
  compare: 'Comparar con otro peleador',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'Elo con los años',
    numbers: 'Estadísticas',
    teams: 'Equipos',
  },
  /** A chip and the title of its section. */
  everyFight: 'Todas las peleas',
  /** A chip and the title of its section. */
  keepExploring: 'Sigue explorando',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: 'Cuánto valió cada noche en nuestro Elo. Abre “Por qué” para ver de dónde salieron los puntos. “Antes de la siguiente” es cómo se movió el número entre peleas: cuando un rival del pasado gana, la pelea con ese rival cuenta más, y cuando pierde, menos.',
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      'Las peleas en otras promotoras también están aquí. Cuentan en nuestro Elo con el 41% del peso de una pelea de la UFC, y aparecen en “Antes de la siguiente” y en el número con el que llega cada debutante.',
    older: (fights) =>
      fights === 1 ? 'Ver 1 pelea más antigua' : `Ver ${fights} peleas más antiguas`,
    note: 'Los puntos y el Elo de después usan solo lo que había pasado hasta esa noche. Los resultados de la misma noche también cuentan, así que de vez en cuando una victoria cuesta unos puntos. Las peleas sin resultado y las descalificaciones no cuentan. Los torneos viejos tenían varias peleas por noche: el cambio de toda la noche está en la última.',
  },
  stories: (name) => `Notas sobre ${name}`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name, rival) => `${name} vs. ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival, rank) => `A quién favorece hoy nuestro Elo. ${rival} es nuestro N.º ${rank}.`,
    },
    ranking: {
      title: (division) => `Ranking de ${division.toLowerCase()}`,
      note: (fighters) => `Los ${fighters} peleadores, según nuestro Elo.`,
    },
    eras: {
      title: (division) => `Eras de ${division.toLowerCase()}`,
      note: 'Nuestro N.º 1 al cierre de cada año, junto a las peleas por el título.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place) => `N.º ${place} entre los Elo más altos de la historia`,
      note: 'Mira los mejores números y las mayores sorpresas.',
    },
    disagreed: {
      title: 'Dónde nuestro juez de IA no coincidió',
      note: (decisions) =>
        decisions === 1
          ? '1 decisión con otro ganador.'
          : `${decisions} decisiones con otro ganador.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: 'Profesional de artes marciales mixtas',
    height: (inches) => `${inches} in`,
  },
};
