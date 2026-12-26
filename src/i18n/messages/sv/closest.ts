import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'De jämnaste UFC-matcherna som någonsin dömts',
    description:
      'Domsluten som delade domarna i flest ronder, med vem varje domare hade som vinnare, rond för rond.',
  },
  title: 'De jämnaste matcherna som någonsin dömts',
  /** `alike` fights had `split` of their `rounds` rounds split. `split` equals `rounds` when it was all of them. */
  intro: (alike, split, rounds) => {
    const which = split === rounds ? `alla ${rounds} ronderna` : `${split} av ${rounds} ronder`;
    return alike === 1
      ? `Bara en match i vår data delade domarna i ${which}.`
      : `${alike} matcher i vår data delade domarna i ${which}. Det här är den där vår AI-domare var minst säker.`;
  },
  empty: 'De jämnaste matcherna dyker upp här efter den första importen.',
  /** `result` is a phrase from the domain with no period: "Cannonier, split decision". */
  where: (result, event, day) => `${result}. ${event}, ${day}.`,
  /** The name of the table of the rounds, for screen readers. */
  rounds: 'Vem som vann varje rond',
  roundByRound: 'Se den rond för rond',
  list: {
    rest: 'Resten av listan',
    titles: 'De jämnaste titelmatcherna',
    /** `name` is a division or a year. */
    of: (name) => `De jämnaste: ${name}`,
    /** The label of the row of chips, for screen readers. */
    filter: 'Vilka matcher',
    all: 'Alla matcher',
    titleFights: 'Titelmatcher',
    byDivision: 'Per viktklass',
    byYear: 'Per år',
    split: (split, rounds) => `${split} av ${rounds}`,
    /** Under the number above. */
    splitNote: 'ronder delade domarna',
    sure: (percent) => `${percent}\u00a0%`,
    /** Under the number above. */
    sureNote: 'så säker var vår AI-domare',
    none: 'Ingen sådan match med alla kort i vår data.',
  },
  note: (total) =>
    `Från ${total.toLocaleString('sv')} domslut med varje domares rondpoäng och vår AI-domares. Ordnade efter antalet ronder där domarna valde olika vinnare, sedan efter hur osäker vår AI-domare var. Jämnt betyder inte fel.`,
};
