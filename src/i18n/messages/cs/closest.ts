import { plural } from '@/core/format';
import type { Messages } from '..';

/** The number a Czech reader says first: 23 starts with "dvacet", 3 129 with "tři". */
const head = (n: number): number =>
  n >= 2000
    ? head(Math.floor(n / 1000))
    : n >= 1000
      ? 0
      : n >= 100
        ? Math.floor(n / 100) * 100
        : n >= 20
          ? Math.floor(n / 10) * 10
          : n;

/** "z 5", but "ze 3", "ze 7", "ze 100": "ze" before s-, š- and a cluster (dvou, tří, čtyř, sta). */
const from = (n: number) =>
  `${[2, 3, 4, 6, 7, 13, 14, 16, 17, 30, 40, 60, 70, 100, 200, 300, 400, 600, 700].includes(head(n)) ? 'ze' : 'z'} ${n}`;

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'Nejtěsnější bodované zápasy v historii UFC',
    description:
      'Rozhodnutí, u kterých se rozhodčí neshodli v nejvíce kolech: koho měl který rozhodčí vepředu, kolo po kole.',
  },
  title: 'Nejtěsnější bodované zápasy historie',
  /** `alike` fights had `split` of their `rounds` rounds split. `split` equals `rounds` when it was all of them. */
  intro: (alike, split, rounds) => {
    const which = split === rounds ? `u všech ${rounds} kol` : `u ${split} ${from(rounds)} kol`;
    if (alike === 1)
      return `Jen v jednom zápase z našich dat se rozhodčí neshodli na vítězi ${which}.`;
    const fights = plural('cs', alike, {
      one: `je ${alike} zápas`,
      few: `jsou ${alike} zápasy`,
      other: `je ${alike} zápasů`,
    });
    return `V našich datech ${fights}, kde se rozhodčí neshodli na vítězi ${which}. Tohle je ten, u kterého si byl náš AI rozhodčí nejméně jistý.`;
  },
  empty: 'Nejtěsnější zápasy se tu objeví po prvním importu.',
  /** `result` is a phrase from the domain with no period: "Cannonier, split decision". */
  where: (result, event, day) => `${result}. ${event}, ${day}.`,
  /** The name of the table of the rounds, for screen readers. */
  rounds: 'Kdo vyhrál které kolo',
  roundByRound: 'Projít zápas kolo po kole',
  list: {
    rest: 'Zbytek seznamu',
    titles: 'Nejtěsnější titulové zápasy',
    /** `name` is a division or a year. */
    of: (name) => `Nejtěsnější: ${name}`,
    /** The label of the row of chips, for screen readers. */
    filter: 'Které zápasy',
    all: 'Všechny zápasy',
    titleFights: 'Titulové zápasy',
    byDivision: 'Podle divize',
    byYear: 'Podle roku',
    split: (split, rounds) => `${split} ${from(rounds)}`,
    /** Under the number above. */
    splitNote: 'kol, kde se rozhodčí neshodli',
    sure: (percent) => `${percent}\u00a0%`,
    /** Under the number above. */
    sureNote: 'jistota našeho AI rozhodčího',
    none: 'V našich datech není žádný takový zápas se všemi kartami.',
  },
  note: (total) =>
    `Z celkem ${total.toLocaleString('cs')} rozhodnutí, u kterých máme bodování kol od každého rozhodčího i od našeho AI rozhodčího. Řazeno podle počtu kol, ve kterých rozhodčí vybrali různé vítěze, a potom podle toho, jak nejistý si byl náš AI rozhodčí. Těsné neznamená špatné.`,
};
