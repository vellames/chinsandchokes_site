import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'De krapste UFC-gevechten ooit gejureerd',
    description:
      'De beslissingen waarbij de juryleden in de meeste rondes verdeeld waren, met wie elk jurylid ronde voor ronde voor had.',
  },
  title: 'De krapste gevechten ooit gejureerd',
  /** `alike` fights had `split` of their `rounds` rounds split. `split` equals `rounds` when it was all of them. */
  intro: (alike: number, split: number, rounds: number) => {
    const which = split === rounds ? `alle ${rounds} rondes` : `${split} van de ${rounds} rondes`;
    return alike === 1
      ? `Maar één gevecht in onze data verdeelde de juryleden in ${which}.`
      : `${alike} gevechten in onze data verdeelden de juryleden in ${which}. Dit is het gevecht waarbij ons AI-jurylid het minst zeker was.`;
  },
  empty: 'De krapste gevechten verschijnen hier na de eerste import.',
  /** `result` is a phrase from the domain with no period: "Cannonier, split decision". */
  where: (result: string, event: string, day: string) => `${result}. ${event}, ${day}.`,
  /** The name of the table of the rounds, for screen readers. */
  rounds: 'Wie elke ronde won',
  roundByRound: 'Bekijk het ronde voor ronde',
  list: {
    rest: 'De rest van de lijst',
    titles: 'De krapste titelgevechten',
    /** `name` is a division or a year. */
    of: (name: string) => `De krapste: ${name}`,
    /** The label of the row of chips, for screen readers. */
    filter: 'Welke gevechten',
    all: 'Alle gevechten',
    titleFights: 'Titelgevechten',
    byDivision: 'Per divisie',
    byYear: 'Per jaar',
    split: (split: number, rounds: number) => `${split} van ${rounds}`,
    /** Under the number above. */
    splitNote: 'rondes verdeelden de juryleden',
    sure: (percent: number) => `${percent}%`,
    /** Under the number above. */
    sureNote: 'ons AI-jurylid, hoe zeker',
    none: 'Geen gevecht zoals dit met alle kaarten in onze data.',
  },
  note: (total: number) =>
    `Uit ${total.toLocaleString('nl')} beslissingen met de rondescores van elk jurylid en die van ons AI-jurylid. Gesorteerd op het aantal rondes waarin de juryleden verschillende winnaars kozen, en daarna op hoe onzeker ons AI-jurylid was. Krap betekent niet fout.`,
};
