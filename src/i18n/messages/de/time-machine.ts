import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'Zeitmaschine der UFC-Rangliste: jeder Tag seit 1993',
    description:
      'Wähl einen Tag und eine Gewichtsklasse: wer in unserem Elo oben stand, nur mit den Ergebnissen bis zu dem Tag, und wo sie heute stehen.',
  },
  empty: 'Die Zeitmaschine startet nach dem ersten Import.',
  kicker: (division) => `Zeitmaschine · ${division}`,
  /** `day` is written out: "July 9, 2020". */
  title: (day) => `Die Rangliste am ${day}`,
  lead: (first, points, second) =>
    points === 0
      ? `${first} und ${second} hatten an der Spitze dasselbe Elo.`
      : `Die Nr.\u00a01 war ${first}, ${points} ${plural('de', points, { one: 'Punkt', other: 'Punkte' })} vor ${second}.`,
  alone: (first) => `Auf der Liste stand nur ${first}.`,
  /** `names` is a ready list: "Gaethje, Oliveira and Makhachev". */
  future: (names, count) =>
    count === 1
      ? `Dahinter lag ${names}, später selbst die Nr.\u00a01.`
      : `Dahinter lagen ${names}, später alle selbst die Nr.\u00a01.`,
  /** The day asked is outside the ones we have. */
  moved: (first, last) =>
    `Unsere Kämpfe reichen von ${first} bis ${last}. Das ist der nächstgelegene Tag, den wir haben.`,
  bar: {
    title: 'Unsere Nr.\u00a01 an diesem Datum, Jahr für Jahr',
    run: (name, from, to) => (from === to ? `${name}, ${from}` : `${name}, ${from} bis ${to}`),
  },
  days: {
    /** The label of the links and the form, for screen readers. */
    label: 'Tag auswählen',
    before: 'Monat davor',
    after: 'Monat danach',
    any: 'Dein Geburtstag oder ein beliebiger Tag',
    go: 'Los',
  },
  divisions: 'Gewichtsklassen',
  list: {
    title: (division) => `${division}, an dem Tag`,
    columns: 'Elo an dem Tag, dann der Platz heute',
    none: 'In den 18 Monaten vor dem Tag hatte niemand in dieser Gewichtsklasse gekämpft.',
    rank: (rank) => `Nr.\u00a0${rank}`,
    /** How many places since that day; 0 is the same place. */
    moved: (places) =>
      places === 0 ? 'Gleicher Platz' : places > 0 ? `${places} hoch` : `${-places} runter`,
    retired: 'Karriere beendet',
    unranked: 'Nicht in der Rangliste',
    lastFought: (month) => `Letzter Kampf: ${month}`,
  },
  note: (ranked) =>
    `Die letzte Spalte zeigt, wo jeder heute in unserer Rangliste steht. Die Liste zählt alle, die in den 18 Monaten vor dem Tag gekämpft hatten, nur mit den damals bekannten Ergebnissen: ${ranked} Kämpfer in dieser Gewichtsklasse.`,
};
