import { formatNumber } from '@/core/format';
import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'Die engsten UFC-Kämpfe, die je gewertet wurden',
    description:
      'Die Punktentscheidungen, bei denen sich die Punktrichter in den meisten Runden uneinig waren, mit dem Rundensieger jedes Punktrichters, Runde für Runde.',
  },
  title: 'Die engsten Kämpfe, die je gewertet wurden',
  /** `alike` fights had `split` of their `rounds` rounds split. `split` equals `rounds` when it was all of them. */
  intro: (alike, split, rounds) => {
    const which = split === rounds ? `allen ${rounds} Runden` : `${split} von ${rounds} Runden`;
    return alike === 1
      ? `Nur bei einem Kampf in unseren Daten waren sich die Punktrichter in ${which} uneinig.`
      : `Bei ${alike} Kämpfen in unseren Daten waren sich die Punktrichter in ${which} uneinig. Bei diesem hier war sich unser KI-Punktrichter am wenigsten sicher.`;
  },
  empty: 'Die engsten Kämpfe erscheinen hier nach dem ersten Import.',
  /** `result` is a phrase from the domain with no period: "Cannonier, split decision". */
  where: (result, event, day) => `${result}. ${event}, ${day}.`,
  /** The name of the table of the rounds, for screen readers. */
  rounds: 'Wer welche Runde gewonnen hat',
  roundByRound: 'Runde für Runde ansehen',
  list: {
    rest: 'Der Rest der Liste',
    titles: 'Die engsten Titelkämpfe',
    /** `name` is a division or a year. */
    of: (name) => `Die engsten: ${name}`,
    /** The label of the row of chips, for screen readers. */
    filter: 'Welche Kämpfe',
    all: 'Alle Kämpfe',
    titleFights: 'Titelkämpfe',
    byDivision: 'Nach Gewichtsklasse',
    byYear: 'Nach Jahr',
    split: (split, rounds) => `${split} von ${rounds}`,
    /** Under the number above. */
    splitNote: 'Runden mit uneinigen Punktrichtern',
    sure: (percent) => `${percent}\u00a0%`,
    /** Under the number above. */
    sureNote: 'so sicher war unser KI-Punktrichter',
    none: 'Kein solcher Kampf mit allen Punktzetteln in unseren Daten.',
  },
  note: (total) =>
    `Aus ${formatNumber(total, 'de')} Punktentscheidungen, bei denen wir die Rundenwertungen aller Punktrichter und die unseres KI-Punktrichters haben. Sortiert nach der Zahl der Runden, in denen die Punktrichter verschiedene Sieger sahen, dann danach, wie unsicher unser KI-Punktrichter war. Eng heißt nicht falsch.`,
};
