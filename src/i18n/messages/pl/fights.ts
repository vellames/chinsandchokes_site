import { formatNumber, plural } from '@/core/format';
import type { Messages } from '..';

const number = (value: number) => formatNumber(value, 'pl');

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since) =>
      since ? `Walki UFC od ${since} roku, runda po rundzie` : 'Walki UFC, runda po rundzie',
    description: (since) =>
      `Wyniki, oficjalne karty punktowe i nasz sędzia AI dla każdej walki UFC${since ? ` od ${since} roku` : ''}. Znajdź rundę, która o wszystkim zdecydowała.`,
  },
  title: (since) => `Wszystkie walki UFC od ${since} roku, runda po rundzie`,
  intro:
    'Zobacz oficjalne karty punktowe obok naszego sędziego AI i znajdź rundę, która zdecydowała o walce.',
  empty: {
    title: 'Analizy walk są w drodze',
    text: 'Pierwsze karty pojawią się tu wkrótce.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner, decisions) => `${number(sameWinner)} z ${number(decisions)}`,
    text: 'decyzji, w których nasz sędzia AI wskazał tego samego zwycięzcę co oficjalni sędziowie.',
    /** `day` is the day of the latest event. */
    note: (day) =>
      `Gale UFC do: ${day}. Większość tych kart punktowych widział już wtedy, gdy go budowaliśmy.`,
  },
  disagreements: {
    title: 'Gdzie widział innego zwycięzcę',
    /** `<b>` wraps the result from the domain: "Strickland, split decision". */
    official: (result) => `Oficjalnie: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card) => `Nasz sędzia AI: <b>${card ?? ''}</b>`,
  },
  eventDay: (event, day) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: 'Przeglądaj walki',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total, name) =>
      `${number(total)} ${plural('pl', total, { one: 'walka', few: 'walki', many: 'walk', other: 'walk' })}${name ? ` dla „${name}”` : ''}`,
    search: 'Znajdź zawodnika',
    submit: 'Szukaj',
    filter: 'Filtruj walki',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: 'Wszystkie walki',
      decisions: 'Decyzje sędziów',
      finishes: 'Przed czasem',
      disagreed: 'Sędzia AI innego zdania',
    },
    /** `<link>` starts the search over. */
    none: (since) =>
      `Żadna walka UFC od ${since} roku nie pasuje. Sprawdź pisownię albo <link>zacznij od nowa</link>.`,
  },
  events: {
    title: (year) => `Gale w ${year} roku`,
    earlier: 'Wcześniejsze lata',
  },
  year: {
    meta: {
      title: (year) => `Gale UFC w ${year} roku: wyniki i karty punktowe`,
      description: (events, year) =>
        `Wszystkie gale UFC, Contender Series i Road to UFC z ${year} roku, które mamy w serwisie (${events}), z wynikami, oficjalnymi kartami punktowymi i naszym sędzią AI.`,
    },
    /** The link back to `/fights`. */
    back: 'Wszystkie walki',
    title: (year) => `Gale w ${year} roku`,
    other: 'Inne lata',
  },
  event: {
    meta: {
      title: (event) => `${event}: karty punktowe, runda po rundzie`,
      description: (fightCount, event, day) =>
        `Wszystkie walki gali ${event} (${day}), razem ${fightCount}: wyniki, oficjalne karty punktowe i nasz sędzia AI.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day, place) => `<link>Wszystkie walki</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland and Yan vs. O'Malley". */
    disagreed: (matchups) => `Nasz sędzia AI widział innego zwycięzcę w walkach: ${matchups}.`,
  },
};
