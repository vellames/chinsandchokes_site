import type { Messages } from '..';

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup) => `${matchup}: las tarjetas, round por round`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline, dek, event, day) => `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event, division, isTitle, day) =>
    `<event>${event}</event> · ${isTitle ? `Pelea por el título de ${division.toLowerCase()}` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: '¿Quién gana si pelean hoy?',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: 'En una franja',
    scorecards: 'Tarjetas',
    elo: 'Puntos de Elo',
  },
  /** A chip and the title of its section. */
  roundByRound: 'Round por round',
  /** A chip and the title of its section. */
  keepExploring: 'Sigue explorando',
  strip: {
    title: 'La pelea en una franja',
    text: 'Cada barra se inclina hacia el peleador al que nuestro juez de IA le dio el round. Más larga quiere decir que estaba más seguro.',
  },
  scorecards: {
    title: 'Las tarjetas',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: 'Las tarjetas cuando terminó',
  },
  wholeFight: 'Toda la pelea',
  lesson: 'En qué fijarte la próxima vez',
  stories: 'Notas con ambos peleadores',
  more: (event) => `Más de ${event}`,
  fullCard: 'Ver la cartelera completa',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: 'Si pelearan hoy',
      note: 'A quién favorece nuestro Elo, y los números lado a lado.',
    },
    /** Under the name of each fighter. */
    fighter: 'Elo con los años, todas las peleas y estadísticas.',
    ranking: {
      title: (division) => `Ranking de ${division.toLowerCase()}`,
      note: (fighters) => `Los ${fighters} peleadores, según nuestro Elo.`,
    },
    eras: {
      title: (division) => `Eras de ${division.toLowerCase()}`,
      note: 'Nuestro N.º 1 al cierre de cada año, junto a las peleas por el título.',
    },
    disagreed: {
      title: 'Más decisiones como esta',
      note: 'Todas las peleas en las que nuestro juez de IA vio otro ganador.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place) => `N.º ${place} entre las mayores sorpresas`,
      note: 'Mira las victorias que nuestro Elo menos esperaba.',
    },
  },
};
