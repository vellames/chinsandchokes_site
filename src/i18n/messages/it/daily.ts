import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: 'Fighter del giorno: indovina chi è della UFC',
    description:
      'Un nome nuovo da indovinare ogni giorno, in sei tentativi. Ognuno ti dice cosa è giusto e da che parte andare.',
  },
  empty: 'Il primo fighter del giorno arriva dopo la prima importazione.',
  kicker: (day) => `Fighter del giorno · ${day}`,
  traits: {
    division: 'Categoria',
    country: 'Paese',
    stance: 'Guardia',
    born: 'Nascita',
    debut: (promotion) => `Esordio ${promotion}`,
    best: 'Miglior Elo',
  },
  facts: (wins, fights, promotion, best) =>
    `${wins} ${wins === 1 ? 'vittoria' : 'vittorie'} in ${fights} ${fights === 1 ? 'incontro' : 'incontri'} ${promotion}.${best === null ? '' : ` Miglior Elo: ${best}.`}`,
  teaser: {
    title: 'Chi è il fighter?',
    text: 'Un nome al giorno, sei tentativi. Il disegno diventa più nitido dopo ognuno.',
    action: 'Gioca oggi',
  },
};
