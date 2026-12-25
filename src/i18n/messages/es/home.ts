import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `Venció a ${opponent}.`;
  return outcome === 'loss' ? `Perdió ante ${opponent}.` : `Peleó con ${opponent}.`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: 'Las primeras notas vienen en camino',
  /** A number as a share, in large type. */
  percent: (value) => `${value}%`,
  /** For search engines and shared links. */
  meta: {
    title: 'Rankings de la UFC por Elo y todas las peleas, round por round',
    description:
      '¿Quién es el mejor peleador de la UFC? Nuestros propios rankings por Elo, división por división, y todas las peleas round por round, con las tarjetas oficiales junto a nuestro juez de IA.',
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: '¿Quién es el <best>mejor</best> peleador de la UFC?',
    text: 'Cada peleador tiene un número, nuestro Elo. Si gana, sube. Si le gana a alguien fuerte, sube más.',
    howItWorks: 'Cómo funciona el número',
    compare: 'Comparar dos peleadores',
    leaders: 'Los mejores de hoy, en cualquier peso',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division, champion, form) => {
      const title = champion ? `${division}, con el cinturón` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed) => `Ver el top ${listed}, libra por libra`,
  },
  moves: {
    title: (event) => `Quién se movió en ${event}`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline, day) =>
      `${headline ? `${headline}. ` : ''}Puntos ganados o perdidos el ${day}.`,
    climbs: 'Mayores subidas',
    drops: 'Mayores caídas',
    /** Who gained points: the result, then how the fight ended (`ending`, like "Split decision"). */
    climbed: (outcome, opponent, ending) => `${against(outcome, opponent)} ${ending}`,
    /** Who lost points: the result, then today's Elo and, in our top 15, the place in the division. */
    dropped: (outcome, opponent, elo, place) =>
      `${against(outcome, opponent)} Ahora ${elo}${place ? `, N.º ${place.rank} en ${place.division.toLowerCase()}` : ''}`,
    seeAll: (fights) => `Ver las ${fights} peleas`,
  },
  eras: {
    kicker: 'Eras',
    title: '¿Quién dominó cada división?',
    /** `reign` is how long, from the domain: "3 years in a row, 2018 to 2020". */
    text: (fighter, division, reign) =>
      `El N.º 1 de nuestro Elo al cierre de cada año, junto a quien ganó la última pelea por el título. ${fighter} fue nuestro N.º 1 en ${division.toLowerCase()} durante ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter, reign) => `${fighter}, ${reign}`,
    more: 'Ver las eras',
  },
  question: {
    kicker: 'Adivina',
    title: '¿Quién llegó al Elo más alto?',
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event, day) => `después de ${event}, ${day}`,
  },
  upset: {
    kicker: 'La mayor sorpresa registrada',
    title: (winner, loser, chance) =>
      `${winner} venció a ${loser}. Nuestro Elo le daba un ${chance}% de probabilidad a quien ganó.`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO in round 1". */
    text: (ending, event, day) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: 'Dónde nuestro juez de IA no coincidió',
    text: 'Decisiones recientes en las que vio otro ganador que los jueces oficiales.',
    eventDay: (event, day) => `${event}, ${day}`,
    roundByRound: 'Ver esta pelea round por round',
    also: 'Aquí tampoco coincidió',
    /** Both come from the domain: "Strickland, split decision" and "Chimaev 48–47". */
    cards: (official, ai) => `Oficial: ${official}. Nuestro juez de IA: ${ai ?? ''}.`,
    every: 'Todas las peleas, round por round',
  },
  divisions: {
    title: 'Quién es mejor en cada peso',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay) =>
      `Nuestro orden, con el puesto de cada peleador en el ranking de la propia UFC${officialDay ? ` del ${officialDay}` : ''} como referencia.`,
    /** The name of the control that picks a division. */
    label: 'División',
    full: (division) => `Ranking completo de ${division.toLowerCase()}`,
  },
  peaks: {
    title: 'Los Elo más altos de la historia',
    text: 'El mejor número de cada peleador.',
    when: (event, day) => `Después de ${event}, ${day}`,
    more: 'Todos los récords y las mayores sorpresas',
  },
  news: {
    title: 'Noticias y análisis',
    all: 'Todas las notas',
  },
};
