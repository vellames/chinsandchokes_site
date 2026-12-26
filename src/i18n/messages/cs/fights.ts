import { plural } from '@/core/format';
import type { Messages } from '..';

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since) =>
      since ? `Zápasy UFC od roku ${since}, kolo po kole` : 'Zápasy UFC, kolo po kole',
    description: (since) =>
      `Výsledky, oficiální bodování a náš AI rozhodčí u každého zápasu UFC${since ? ` od roku ${since}` : ''}. Najděte kolo, které rozhodlo.`,
  },
  title: (since) => `Všechny zápasy UFC od roku ${since}, kolo po kole`,
  intro:
    'Podívejte se na oficiální bodování vedle našeho AI rozhodčího a najděte kolo, které zápas rozhodlo.',
  empty: {
    title: 'Rozbory zápasů jsou na cestě',
    text: 'První karty tu budou brzy.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner, decisions) =>
      `${sameWinner.toLocaleString('cs')} z ${decisions.toLocaleString('cs')}`,
    text: 'rozhodnutí, kde náš AI rozhodčí vybral stejného vítěze jako oficiální rozhodčí.',
    /** `day` is the day of the latest event. */
    note: (day) => `Turnaje UFC do ${day}. Většinu těchto bodování už viděl, když jsme ho stavěli.`,
  },
  disagreements: {
    title: 'Kde viděl jiného vítěze',
    /** `<b>` wraps the result from the domain: "Strickland, split decision". */
    official: (result) => `Oficiálně: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card) => `Náš AI rozhodčí: <b>${card ?? ''}</b>`,
  },
  eventDay: (event, day) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: 'Procházet zápasy',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total, name) =>
      `${total.toLocaleString('cs')} ${plural('cs', total, { one: 'zápas', few: 'zápasy', other: 'zápasů' })}${name ? ` pro „${name}“` : ''}`,
    search: 'Najít bojovníka',
    submit: 'Hledat',
    filter: 'Filtrovat zápasy',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: 'Všechny zápasy',
      decisions: 'Na body',
      finishes: 'Ukončení',
      disagreed: 'AI rozhodčí nesouhlasil',
    },
    /** `<link>` starts the search over. */
    none: (since) =>
      `Žádný zápas UFC od roku ${since} neodpovídá. Zkontrolujte pravopis, nebo <link>začněte znovu</link>.`,
  },
  events: {
    title: (year) => `Turnaje roku ${year}`,
    earlier: 'Dřívější roky',
  },
  year: {
    meta: {
      title: (year) => `Turnaje UFC v roce ${year}: výsledky a bodování`,
      description: (events, year) =>
        `Turnaje UFC, Contender Series a Road to UFC z roku ${year}, které pokrýváme (celkem ${events}): výsledky, oficiální bodování a náš AI rozhodčí.`,
    },
    /** The link back to `/fights`. */
    back: 'Všechny zápasy',
    title: (year) => `Turnaje v roce ${year}`,
    other: 'Další roky',
  },
  event: {
    meta: {
      title: (event) => `${event}: bodování kolo po kole`,
      description: (fightCount, event, day) =>
        `${event} (${day}), zápasů celkem ${fightCount}: výsledky, oficiální bodování a náš AI rozhodčí.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day, place) => `<link>Všechny zápasy</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland and Yan vs. O'Malley". */
    disagreed: (matchups) => `Náš AI rozhodčí viděl jiného vítěze v zápasech: ${matchups}.`,
  },
};
