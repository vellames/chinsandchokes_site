/** `/compare/path`: from one fighter to another through wins. */
export const path = {
  meta: {
    title: 'Path to a win: from any UFC fighter to another',
    description:
      'A beat B, who beat C: the shortest chain of wins between two UFC fighters. Matt Serra gets to Jon Jones in four.',
  },
  kicker: 'Path to a win',
  /** Before the reader picks anyone. */
  title: 'Who beat someone who beat…',
  intro: 'Pick two fighters. We look for the shortest chain of wins from one to the other.',
  found: {
    title: (from: string, to: string, steps: number) =>
      steps === 1 ? `${from} beat ${to}` : `${from} beat ${to}, in ${steps} steps`,
    text: (steps: number, met: boolean) =>
      steps === 1
        ? 'No detour: this one really happened.'
        : `A chain of ${steps} wins, one after the other.${met ? '' : ' The two never fought each other on this site.'}`,
  },
  none: {
    title: (from: string, to: string) => `No path from ${from} to ${to}`,
    text: 'Follow every win, and the wins of everyone beaten, and it never gets there.',
    reverse: 'Try the other way around',
  },
  form: { from: 'From', to: 'To', submit: 'Find the path' },
  /** Between two fighters of the chain. */
  beat: 'beat',
  where: (event: string, day: string) => `${event}, ${day}`,
  more: {
    title: 'More strange paths',
    pair: (from: string, to: string) => `${from} to ${to}`,
    /** `names` is a ready list: "Santos and Martins". */
    through: (names: string) => `Through ${names}`,
    steps: (steps: number) => `${steps} ${steps === 1 ? 'step' : 'steps'}`,
    surprise: 'Surprise me',
  },
  note: "Always the shortest path, using official results in the fights on this site. Not every pair has one. It's a game: it says nothing about who would win.",
};
