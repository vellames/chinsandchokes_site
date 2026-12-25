/** `/closest-fights`: the fights that split the judges the most. */
export const closest = {
  meta: {
    title: 'The closest UFC fights ever judged',
    description:
      'The decisions that split the judges in the most rounds, with who each judge had winning, round by round.',
  },
  title: 'The closest fights ever judged',
  /** `alike` fights had `split` of their `rounds` rounds split. `split` equals `rounds` when it was all of them. */
  intro: (alike: number, split: number, rounds: number) => {
    const which = split === rounds ? `all ${rounds} rounds` : `${split} of ${rounds} rounds`;
    return alike === 1
      ? `Only one fight in our data split the judges in ${which}.`
      : `${alike} fights in our data split the judges in ${which}. This is the one that left our AI judge the least sure.`;
  },
  empty: 'The closest fights show up here after the first import.',
  /** `result` is a phrase from the domain with no period: "Cannonier, split decision". */
  where: (result: string, event: string, day: string) => `${result}. ${event}, ${day}.`,
  /** The name of the table of the rounds, for screen readers. */
  rounds: 'Who won each round',
  roundByRound: 'See it round by round',
  list: {
    rest: 'The rest of the list',
    titles: 'The closest title fights',
    /** `name` is a division or a year. */
    of: (name: string) => `The closest: ${name}`,
    /** The label of the row of chips, for screen readers. */
    filter: 'Which fights',
    all: 'All fights',
    titleFights: 'Title fights',
    byDivision: 'By division',
    byYear: 'By year',
    split: (split: number, rounds: number) => `${split} of ${rounds}`,
    /** Under the number above. */
    splitNote: 'rounds split the judges',
    sure: (percent: number) => `${percent}%`,
    /** Under the number above. */
    sureNote: 'our AI judge, how sure',
    none: 'No fight like that with every card in our data.',
  },
  note: (total: number) =>
    `From ${total.toLocaleString('en-US')} decisions with every judge's round scores and our AI judge's. Ordered by the number of rounds where the judges picked different winners, then by how unsure our AI judge was. Close doesn't mean wrong.`,
};
