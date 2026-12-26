import { plural } from '@/core/format';
import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('sv');

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since) =>
      since ? `UFC-matcher sedan ${since}, rond för rond` : 'UFC-matcher, rond för rond',
    description: (since) =>
      `Resultat, officiella domarkort och vår AI-domare för varje UFC-match${since ? ` sedan ${since}` : ''}. Hitta ronden som avgjorde.`,
  },
  title: (since) => `Alla UFC-matcher sedan ${since}, rond för rond`,
  intro:
    'Se de officiella domarkorten bredvid vår AI-domare, och hitta ronden som avgjorde matchen.',
  empty: {
    title: 'Matchanalyserna är på väg',
    text: 'De första matchkorten landar här snart.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner, decisions) => `${number(sameWinner)} av ${number(decisions)}`,
    text: 'domslut där vår AI-domare valde samma vinnare som de officiella domarna.',
    /** `day` is the day of the latest event. */
    note: (day) =>
      `UFC-galor till och med ${day}. Den hade redan sett de flesta av de här domarkorten när vi byggde den.`,
  },
  disagreements: {
    title: 'Där den såg en annan vinnare',
    /** `<b>` wraps the result from the domain: "Strickland, split decision". */
    official: (result) => `Officiellt: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card) => `Vår AI-domare: <b>${card ?? ''}</b>`,
  },
  eventDay: (event, day) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: 'Bläddra bland matcher',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total, name) =>
      `${number(total)} ${plural('sv', total, { one: 'match', other: 'matcher' })}${name ? ` för ”${name}”` : ''}`,
    search: 'Hitta en fighter',
    submit: 'Sök',
    filter: 'Filtrera matcher',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: 'Alla matcher',
      decisions: 'Gick till domarna',
      finishes: 'Avslut',
      disagreed: 'AI-domaren höll inte med',
    },
    /** `<link>` starts the search over. */
    none: (since) =>
      `Ingen UFC-match sedan ${since} matchar. Kolla stavningen, eller <link>börja om</link>.`,
  },
  events: {
    title: (year) => `Galor ${year}`,
    earlier: 'Tidigare år',
  },
  year: {
    meta: {
      title: (year) => `UFC-galor ${year}: resultat och domarkort`,
      description: (events, year) =>
        `Alla ${events} galor från UFC, Contender Series och Road to UFC som vi bevakar från ${year}, med resultat, officiella domarkort och vår AI-domare.`,
    },
    /** The link back to `/fights`. */
    back: 'Alla matcher',
    title: (year) => `Galor ${year}`,
    other: 'Andra år',
  },
  event: {
    meta: {
      title: (event) => `${event}: domarkorten, rond för rond`,
      description: (fightCount, event, day) =>
        `Alla ${fightCount} matcher från ${event} (${day}): resultat, officiella domarkort och vår AI-domare.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day, place) => `<link>Alla matcher</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland and Yan vs. O'Malley". */
    disagreed: (matchups) => `Vår AI-domare såg en annan vinnare i ${matchups}.`,
  },
};
