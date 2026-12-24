import type { Messages } from '..';

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since) =>
      since
        ? `Peleas de la UFC desde ${since}, round por round`
        : 'Peleas de la UFC, round por round',
    description: (since) =>
      `Resultados, tarjetas oficiales y nuestro juez de IA para todas las peleas de la UFC${since ? ` desde ${since}` : ''}. Encuentra el round que la decidió.`,
  },
  title: (since) => `Todas las peleas de la UFC desde ${since}, round por round`,
  intro:
    'Mira las tarjetas oficiales junto a nuestro juez de IA, y encuentra el round que decidió la pelea.',
  empty: {
    title: 'Los análisis de peleas vienen en camino',
    text: 'Las primeras carteleras llegan pronto.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner, decisions) =>
      `${sameWinner.toLocaleString('es')} de ${decisions.toLocaleString('es')}`,
    text: 'decisiones en las que nuestro juez de IA eligió al mismo ganador que los jueces oficiales.',
    /** `day` is the day of the latest event. */
    note: (day) =>
      `Eventos de la UFC hasta el ${day}. Ya había visto la mayoría de estas tarjetas cuando lo construimos.`,
  },
  disagreements: {
    title: 'Dónde vio otro ganador',
    /** `<b>` wraps the result from the domain: "Strickland, split decision". */
    official: (result) => `Oficial: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card) => `Nuestro juez de IA: <b>${card ?? ''}</b>`,
  },
  eventDay: (event, day) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: 'Explorar peleas',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total, name) =>
      `${total.toLocaleString('es')} ${total === 1 ? 'pelea' : 'peleas'}${name ? ` para “${name}”` : ''}`,
    search: 'Buscar peleador',
    submit: 'Buscar',
    filter: 'Filtrar peleas',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: 'Todas',
      decisions: 'A las tarjetas',
      finishes: 'Finalizaciones',
      disagreed: 'Juez de IA en contra',
    },
    /** `<link>` starts the search over. */
    none: (since) =>
      `Ninguna pelea de la UFC desde ${since} coincide. Revisa cómo se escribe, o <link>empieza de nuevo</link>.`,
  },
  events: {
    title: (year) => `Eventos de ${year}`,
    earlier: 'Años anteriores',
  },
  year: {
    meta: {
      title: (year) => `Eventos de la UFC en ${year}: resultados y tarjetas`,
      description: (events, year) =>
        `Los ${events} eventos de la UFC, el Contender Series y Road to UFC que cubrimos de ${year}, con resultados, tarjetas oficiales y nuestro juez de IA.`,
    },
    /** The link back to `/fights`. */
    back: 'Todas las peleas',
    title: (year) => `Eventos de ${year}`,
    other: 'Otros años',
  },
  event: {
    meta: {
      title: (event) => `${event}: las tarjetas, round por round`,
      description: (fightCount, event, day) =>
        `Las ${fightCount} peleas de ${event} (${day}): resultados, tarjetas oficiales y nuestro juez de IA.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day, place) => `<link>Todas las peleas</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland and Yan vs. O'Malley". */
    disagreed: (matchups) => `Nuestro juez de IA vio otro ganador en ${matchups}.`,
  },
};
