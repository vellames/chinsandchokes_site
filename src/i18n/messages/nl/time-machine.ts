import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'Tijdmachine voor de UFC-ranglijst: elke dag sinds 1993',
    description:
      'Kies een dag en een divisie: wie stond er bovenaan in onze Elo, met alleen de resultaten tot die dag, en waar staan ze nu.',
  },
  empty: 'De tijdmachine start na de eerste import.',
  kicker: (division: string) => `Tijdmachine · ${division}`,
  /** `day` is written out: "July 9, 2020". */
  title: (day: string) => `De ranglijst op ${day}`,
  lead: (first: string, points: number, second: string) =>
    points === 0
      ? `${first} en ${second} stonden bovenaan met dezelfde Elo.`
      : `${first} was de nr. 1, ${points} ${plural('nl', points, { one: 'punt', other: 'punten' })} voor op ${second}.`,
  alone: (first: string) => `${first} was de enige op de lijst.`,
  /** `names` is a ready list: "Gaethje, Oliveira and Makhachev". */
  future: (names: string, count: number) =>
    plural('nl', count, {
      one: `Daarachter stond ${names}, een toekomstige nr. 1.`,
      other: `Daarachter stonden ${names}, toekomstige nummers 1.`,
    }),
  /** The day asked is outside the ones we have. */
  moved: (first: string, last: string) =>
    `Onze gevechten lopen van ${first} tot ${last}. Dit is de dichtstbijzijnde dag die we hebben.`,
  bar: {
    title: 'Onze nr. 1 op deze datum, jaar voor jaar',
    run: (name: string, from: number, to: number) =>
      from === to ? `${name}, ${from}` : `${name}, ${from} tot ${to}`,
  },
  days: {
    /** The label of the links and the form, for screen readers. */
    label: 'Kies een dag',
    before: 'Maand eerder',
    after: 'Maand later',
    any: 'Je verjaardag, of welke dag ook',
    go: 'Toon',
  },
  divisions: 'Divisies',
  list: {
    title: (division: string) => `${division}, die dag`,
    columns: 'Elo die dag, daarna de plek van vandaag',
    none: 'Niemand had in de 18 maanden voor die dag in dit gewicht gevochten.',
    rank: (rank: number) => `Nr. ${rank}`,
    /** How many places since that day; 0 is the same place. */
    moved: (places: number) =>
      places === 0 ? 'Zelfde plek' : places > 0 ? `${places} omhoog` : `${-places} omlaag`,
    retired: 'Gestopt',
    unranked: 'Niet op de ranglijst',
    lastFought: (month: string) => `Laatste gevecht ${month}`,
  },
  note: (ranked: number) =>
    `De laatste kolom is waar ieder vandaag op onze ranglijst staat. De lijst telt wie in de 18 maanden voor die dag had gevochten, met alleen de resultaten die toen bekend waren: ${ranked} ${plural('nl', ranked, { one: 'vechter', other: 'vechters' })} in dit gewicht.`,
};
