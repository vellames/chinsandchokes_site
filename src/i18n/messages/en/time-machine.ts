/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine = {
  meta: {
    title: 'UFC ranking time machine: any day since 1993',
    description:
      'Pick a day and a division: who was on top in our Elo, knowing only the results up to that day, and where they are now.',
  },
  empty: 'The time machine starts after the first import.',
  kicker: (division: string) => `Time machine · ${division}`,
  /** `day` is written out: "July 9, 2020". */
  title: (day: string) => `The ranking on ${day}`,
  lead: (first: string, points: number, second: string) =>
    points === 0
      ? `${first} and ${second} had the same Elo on top.`
      : `${first} was No. 1, ${points} ${points === 1 ? 'point' : 'points'} ahead of ${second}.`,
  alone: (first: string) => `${first} was the only one on the list.`,
  /** `names` is a ready list: "Gaethje, Oliveira and Makhachev". */
  future: (names: string, count: number) =>
    count === 1 ? `Behind was ${names}, a future No. 1.` : `Behind were ${names}, future No. 1s.`,
  /** The day asked is outside the ones we have. */
  moved: (first: string, last: string) =>
    `Our fights go from ${first} to ${last}. This is the closest day we have.`,
  bar: {
    title: 'Our No. 1 on this date, year by year',
    run: (name: string, from: number, to: number) =>
      from === to ? `${name}, ${from}` : `${name}, ${from} to ${to}`,
  },
  days: {
    /** The label of the links and the form, for screen readers. */
    label: 'Pick a day',
    before: 'Month before',
    after: 'Month after',
    any: 'Your birthday, or any day',
    go: 'Go',
  },
  divisions: 'Divisions',
  list: {
    title: (division: string) => `${division}, that day`,
    columns: 'Elo that day, then rank today',
    none: 'Nobody had fought at this weight in the 18 months before that day.',
    rank: (rank: number) => `No. ${rank}`,
    /** How many places since that day; 0 is the same place. */
    moved: (places: number) =>
      places === 0 ? 'Same place' : places > 0 ? `Up ${places}` : `Down ${-places}`,
    retired: 'Retired',
    unranked: 'Not ranked',
    lastFought: (month: string) => `Last fought ${month}`,
  },
  note: (ranked: number) =>
    `The last column is where each one is in our ranking today. The list counts who had fought in the 18 months before that day, using only results known by then: ${ranked} ${ranked === 1 ? 'fighter' : 'fighters'} at this weight.`,
};
