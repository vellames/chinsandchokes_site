import { plural } from '@/core/format';
import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "in het lichtgewicht"; a list that isn't a weight class reads "in catchweight". */
const inDivision = (division: string) =>
  /gewicht/i.test(division) ? `in het ${lower(division)}` : `in ${lower(division)}`;

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name: string) => `${name}: record, statistieken en elk gevecht`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name: string, record: string | null, fights: number) =>
      `${name}${record ? ` staat als prof op ${record}` : ''}. ${fights} ${plural('nl', fights, { one: 'gevecht', other: 'gevechten' })} ronde voor ronde, met de officiële scorekaarten en ons AI-jurylid.`,
  },
  /** The main button. */
  compare: 'Vergelijk met een andere vechter',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'Elo door de jaren',
    numbers: 'Statistieken',
    teams: 'Teams',
  },
  /** A chip and the title of its section. */
  everyFight: 'Elk gevecht',
  /** A chip and the title of its section. */
  keepExploring: 'Verder kijken',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: 'Wat elke avond waard was in onze Elo. Open “Waarom” om te zien waar de punten vandaan kwamen. “Voor het volgende” is hoe het getal tussen twee gevechten bewoog: als een eerdere tegenstander wint, telt het gevecht tegen die tegenstander zwaarder, en als die verliest, minder zwaar.',
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      'Gevechten in andere organisaties staan hier ook. Ze tellen in onze Elo voor 41% van het gewicht van een UFC-gevecht, en je ziet ze terug in “Voor het volgende” en in het getal waarmee een nieuwkomer binnenkomt.',
    older: (fights: number) =>
      `Toon ${fights} ${plural('nl', fights, { one: 'ouder gevecht', other: 'oudere gevechten' })}`,
    note: 'De punten en de Elo erna gebruiken alleen wat er tot die avond was gebeurd. Resultaten van dezelfde avond tellen ook mee, dus heel af en toe kost een zege een paar punten. No contests en diskwalificaties tellen niet. Oude toernooien hadden meerdere gevechten per avond: de verandering over de hele avond staat bij het laatste.',
  },
  stories: (name: string) => `Artikelen over ${name}`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name: string, rival: string) => `${name} vs. ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival: string, rank: number) =>
        `Wie volgens onze Elo vandaag de favoriet is. ${rival} is onze nr. ${rank}.`,
    },
    ranking: {
      title: (division: string) => `Ranglijst ${inDivision(division)}`,
      note: (fighters: number) => `Alle ${fighters} vechters, volgens onze Elo.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division: string) => `Tijdperken ${inDivision(division)}`,
      note: 'Onze nr. 1 aan het eind van elk jaar, naast de titelgevechten.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place: number) => `Nr. ${place} van de hoogste Elo ooit`,
      note: 'Bekijk de beste cijfers en de grootste verrassingen.',
    },
    disagreed: {
      title: 'Waar ons AI-jurylid het oneens was',
      note: (decisions: number) =>
        `${decisions} ${plural('nl', decisions, { one: 'beslissing', other: 'beslissingen' })} met een andere winnaar.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: 'MMA-vechter',
    height: (inches: number) => `${inches} in`,
  },
};
