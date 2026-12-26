import { plural } from '@/core/format';
import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('nl');

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since: string | undefined) =>
      since ? `UFC-gevechten sinds ${since}, ronde voor ronde` : 'UFC-gevechten, ronde voor ronde',
    description: (since: string | undefined) =>
      `Uitslagen, officiële scorekaarten en ons AI-jurylid voor elk UFC-gevecht${since ? ` sinds ${since}` : ''}. Vind de ronde die het besliste.`,
  },
  title: (since: string) => `Elk UFC-gevecht sinds ${since}, ronde voor ronde`,
  intro:
    'Bekijk de officiële scorekaarten naast ons AI-jurylid, en vind de ronde die het gevecht besliste.',
  empty: {
    title: 'De gevechtsanalyses komen eraan',
    text: 'De eerste cards staan hier binnenkort.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner: number, decisions: number) =>
      `${number(sameWinner)} van de ${number(decisions)}`,
    text: 'beslissingen waarin ons AI-jurylid dezelfde winnaar koos als de officiële juryleden.',
    /** `day` is the day of the latest event. */
    note: (day: string) =>
      `UFC-evenementen tot en met ${day}. Het had de meeste van deze scorekaarten al gezien toen we het bouwden.`,
  },
  disagreements: {
    title: 'Waar het een andere winnaar zag',
    /** `<b>` wraps the result from the domain: "Strickland, split decision". */
    official: (result: string) => `Officieel: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card: string | null) => `Ons AI-jurylid: <b>${card ?? ''}</b>`,
  },
  eventDay: (event: string, day: string) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: 'Door de gevechten bladeren',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total: number, name: string | null) =>
      `${number(total)} ${plural('nl', total, { one: 'gevecht', other: 'gevechten' })}${name ? ` voor “${name}”` : ''}`,
    search: 'Zoek een vechter',
    submit: 'Zoeken',
    filter: 'Gevechten filteren',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: 'Alle gevechten',
      decisions: 'Naar de jury',
      finishes: 'Finishes',
      disagreed: 'AI-jurylid oneens',
    },
    /** `<link>` starts the search over. */
    none: (since: string) =>
      `Geen UFC-gevecht sinds ${since} gevonden. Controleer de spelling, of <link>begin opnieuw</link>.`,
  },
  events: {
    title: (year: string) => `Evenementen van ${year}`,
    earlier: 'Eerdere jaren',
  },
  year: {
    meta: {
      title: (year: string) => `UFC-evenementen in ${year}: uitslagen en scorekaarten`,
      description: (events: number, year: string) =>
        `Alle ${events} evenementen van de UFC, de Contender Series en Road to UFC uit ${year} die we volgen, met uitslagen, officiële scorekaarten en ons AI-jurylid.`,
    },
    /** The link back to `/fights`. */
    back: 'Alle gevechten',
    title: (year: string) => `Evenementen in ${year}`,
    other: 'Andere jaren',
  },
  event: {
    meta: {
      title: (event: string) => `${event}: de scorekaarten, ronde voor ronde`,
      description: (fightCount: number, event: string, day: string) =>
        `Alle ${fightCount} gevechten van ${event} (${day}): uitslagen, officiële scorekaarten en ons AI-jurylid.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day: string, place: string) =>
      `<link>Alle gevechten</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland and Yan vs. O'Malley". */
    disagreed: (matchups: string) => `Ons AI-jurylid zag een andere winnaar in ${matchups}.`,
  },
};
