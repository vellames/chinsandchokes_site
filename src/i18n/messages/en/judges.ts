const count = (n: number) => n.toLocaleString('en-US');
const fights = (n: number) => `${count(n)} ${n === 1 ? 'fight' : 'fights'}`;

/** "a", "a and b", "a, b and c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges = {
  meta: {
    title: 'UFC judges by the numbers: who agrees with whom',
    description:
      'How often each official UFC judge gives a round to the same fighter as the other judges, and as our AI judge.',
  },
  title: 'UFC judges by the numbers',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    'How often each official judge gives a round to the same fighter as the judges sitting next to them, and as our AI judge. <link>How our AI judge works</link>',
  empty: 'The judges show up here after the first import of fights with scorecards.',
  field: {
    title: 'All judges together',
    text: (rounds: number, scored: number, judges: number) =>
      `From ${count(rounds)} rounds of ${count(scored)} fights that went to the cards, scored by ${count(judges)} judges. Our AI judge learned from most of these rounds, so its number here runs a little high: the fair test is on its own page.`,
    /** Each one ends a sentence that starts with a percentage: "86.4% of the time, ...". */
    facts: {
      peers: 'of the time, two official judges give a round to the same fighter',
      ai: 'of the time, our AI judge gives it to the same fighter as an official judge',
      alone: 'of the time, a judge is alone against the other two',
    },
  },
  table: {
    title: 'Judge by judge',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough: number) =>
      `The judges with ${enough} fights or more, busiest first. This is no ranking of who judges best: agreeing with the others isn't the same as being right, and judges who get more close fights will disagree more. A point or two apart is noise.`,
    /** Column headers. */
    columns: {
      judge: 'Judge',
      peers: 'Same as other judges',
      ai: 'Same as our AI judge',
      alone: 'Alone',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored: number, from: string, to: string) =>
      `${count(scored)} fights, ${from === to ? from : `${from} to ${to}`}`,
    more: (judges: number, enough: number) =>
      `${count(judges)} more judges scored fewer than ${enough} fights. With so few, the numbers swing by luck, so they stay out of the table.`,
  },
  judge: {
    metaTitle: (name: string) => `${name}: UFC judge by the numbers`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name: string, scored: number, peers: string, ai: string) =>
      `${name} scored ${scored} UFC ${scored === 1 ? 'fight' : 'fights'}. Same round winner as another official judge ${peers} of the time, and as our AI judge ${ai}.`,
    all: 'All judges',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored: number, rounds: number, from: string, to: string) =>
      `Official judge on ${count(scored)} UFC ${scored === 1 ? 'fight' : 'fights'} that went to the cards, ${count(rounds)} rounds in all, ${from === to ? `in ${from}` : `from ${from} to ${to}`}.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name: string) => `The numbers of ${name}`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: 'of the time, the same round winner as another official judge',
      ai: 'of the time, the same round winner as our AI judge',
      alone: 'of the time, alone against the other two judges',
    },
    /** The same percentage for every judge together. */
    allJudges: (share: string) => `All judges: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'With so few fights, these numbers swing by luck: one round moves them by several points. <link>How our AI judge works</link>',
      enough:
        "Agreeing with the others isn't the same as being right, and a judge who gets more close fights will disagree more. <link>How our AI judge works</link>",
    },
    split: {
      title: 'When the cards split',
      none: 'No split or majority decision on the cards we have from this judge.',
      text: "Split and majority decisions, where the three cards didn't name the same winner.",
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (
        scored: number,
        had: { readonly winner: number; readonly loser: number; readonly draw: number },
      ) =>
        `${fights(scored)}. Had ${list(
          [
            had.winner > 0 && `the winner ahead in ${had.winner}`,
            had.loser > 0 && `the loser in ${had.loser}`,
            had.draw > 0 && `a draw in ${had.draw}`,
          ].filter((part) => part !== false),
        )}.`,
      /** The label of the list, for screen readers. */
      label: 'Split cards',
      recent: (shown: number) => `The ${shown} most recent.`,
      beat: (winner: string, loser: string) => `${winner} beat ${loser}`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: { winner: 'Had the winner', loser: 'Had the loser', draw: 'Had a draw' },
    },
  },
};
