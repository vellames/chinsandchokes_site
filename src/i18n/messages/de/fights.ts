import { formatNumber, plural } from '@/core/format';
import type { Messages } from '..';

const number = (value: number) => formatNumber(value, 'de');

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since) =>
      since ? `UFC-Kämpfe seit ${since}, Runde für Runde` : 'UFC-Kämpfe, Runde für Runde',
    description: (since) =>
      `Ergebnisse, offizielle Punktzettel und unser KI-Punktrichter für jeden UFC-Kampf${since ? ` seit ${since}` : ''}. Finde die Runde, die ihn entschieden hat.`,
  },
  title: (since) => `Jeder UFC-Kampf seit ${since}, Runde für Runde`,
  intro:
    'Sieh dir die offiziellen Punktzettel neben unserem KI-Punktrichter an und finde die Runde, die den Kampf entschieden hat.',
  empty: {
    title: 'Die Kampfanalysen sind unterwegs',
    text: 'Die ersten Fight Cards kommen bald.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner, decisions) => `${number(sameWinner)} von ${number(decisions)}`,
    text: 'Punktentscheidungen, bei denen unser KI-Punktrichter denselben Sieger hatte wie die offiziellen Punktrichter.',
    /** `day` is the day of the latest event. */
    note: (day) =>
      `UFC-Events bis ${day}. Die meisten dieser Punktzettel kannte er schon, als wir ihn gebaut haben.`,
  },
  disagreements: {
    title: 'Wo er einen anderen Sieger sah',
    /** `<b>` wraps the result from the domain: "Strickland, split decision". */
    official: (result) => `Offiziell: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card) => `Unser KI-Punktrichter: <b>${card ?? ''}</b>`,
  },
  eventDay: (event, day) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: 'Kämpfe durchsuchen',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total, name) =>
      `${number(total)} ${plural('de', total, { one: 'Kampf', other: 'Kämpfe' })}${name ? ` für „${name}“` : ''}`,
    search: 'Kämpfer suchen',
    submit: 'Suchen',
    filter: 'Kämpfe filtern',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: 'Alle Kämpfe',
      decisions: 'Nach Punkten',
      finishes: 'Finishes',
      disagreed: 'KI-Punktrichter anderer Meinung',
    },
    /** `<link>` starts the search over. */
    none: (since) =>
      `Kein UFC-Kampf seit ${since} passt dazu. Prüf die Schreibweise oder <link>fang von vorn an</link>.`,
  },
  events: {
    title: (year) => `Events ${year}`,
    earlier: 'Frühere Jahre',
  },
  year: {
    meta: {
      title: (year) => `UFC-Events ${year}: Ergebnisse und Punktzettel`,
      description: (events, year) =>
        `Alle ${events} Events von UFC, Contender Series und Road to UFC aus ${year}, die wir abdecken, mit Ergebnissen, offiziellen Punktzetteln und unserem KI-Punktrichter.`,
    },
    /** The link back to `/fights`. */
    back: 'Alle Kämpfe',
    title: (year) => `Events ${year}`,
    other: 'Andere Jahre',
  },
  event: {
    meta: {
      title: (event) => `${event}: die Punktzettel, Runde für Runde`,
      description: (fightCount, event, day) =>
        `Alle ${fightCount} Kämpfe von ${event} (${day}): Ergebnisse, offizielle Punktzettel und unser KI-Punktrichter.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day, place) => `<link>Alle Kämpfe</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland and Yan vs. O'Malley". */
    disagreed: (matchups) => `Unser KI-Punktrichter sah einen anderen Sieger bei ${matchups}.`,
  },
};
