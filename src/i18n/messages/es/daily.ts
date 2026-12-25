import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: 'Peleador del día: adivina quién es de la UFC',
    description:
      'Un nombre nuevo para adivinar cada día, en seis intentos. Cada uno te dice qué acertaste y hacia dónde ir.',
  },
  empty: 'El primer peleador del día llega después de la primera importación.',
  kicker: (day) => `Peleador del día · ${day}`,
  traits: {
    division: 'División',
    country: 'País',
    stance: 'Guardia',
    born: 'Nació',
    debut: (promotion) => `Debut en ${promotion}`,
    best: 'Mejor Elo',
  },
  facts: (wins, fights, promotion, best) =>
    `${wins} ${wins === 1 ? 'victoria' : 'victorias'} en ${fights} ${fights === 1 ? 'pelea' : 'peleas'} en ${promotion}.${best === null ? '' : ` Mejor Elo: ${best}.`}`,
  teaser: {
    title: '¿Quién es el peleador?',
    text: 'Un nombre al día, seis intentos. El dibujo se ve más nítido después de cada uno.',
    action: 'Jugar hoy',
  },
};
