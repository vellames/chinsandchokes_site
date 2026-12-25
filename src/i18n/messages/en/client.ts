/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client = {
  theme: {
    group: 'Theme',
    system: 'System',
    light: 'Light',
    dark: 'Dark',
    lightTheme: 'Light theme',
    darkTheme: 'Dark theme',
  },
  language: 'Language',
  error: {
    kicker: 'Something went wrong',
    title: 'Stand-up called',
    text: "We couldn't load this page. Try again in a moment.",
    retry: 'Try again',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak: number, when: string) => `Peak ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right: boolean, name: string, points: number) =>
      `${right ? 'Right' : 'Not this time'}. ${name} peaked ${points} ${points === 1 ? 'point' : 'points'} higher.`,
    sideBySide: 'See them side by side',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name: string) =>
      `Elo of ${name} after each fight. Use the left and right arrow keys to read it fight by fight.`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point: {
      day: string;
      result: string;
      opponent: string;
      elo: number;
      change: string;
    }) =>
      `${point.day}: ${point.result} against ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Win vs. Islam Makhachev". */
    versus: (result: string, opponent: string) => `${result} vs. ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo: number) => `Elo ${elo} that night`,
    /** Next to the change of the night: "+12 to Elo 1650". */
    toElo: (elo: number) => `to Elo ${elo}`,
    roundByRound: 'Round by round',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Won',
    lostOrDrew: 'Lost or drew',
    titleWon: 'Title fight won',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Show',
    /** What a screen reader says of a button: "UFC, 12 fights". */
    option: (label: string, count: number) =>
      `${label}, ${count.toLocaleString('en-US')} ${count === 1 ? 'fight' : 'fights'}`,
  },
  roundExplorer: {
    choose: 'Choose a round',
    round: (number: number) => `Round ${number}`,
    /** The tab itself: as short as it gets. */
    tab: (number: number) => `R${number}`,
  },
  daily: {
    title: "Who's the fighter?",
    intro: 'Six guesses. Lime means you got it. An arrow says if the answer is higher or lower.',
    /** The title once it is over. */
    solved: (guesses: number) =>
      `Got it in ${['one', 'two', 'three', 'four', 'five', 'six'][guesses - 1] ?? guesses}`,
    lost: (name: string) => `It was ${name}`,
    /** What a screen reader says of the blurred drawing. */
    picture: 'A blurred drawing of the fighter of the day',
    sharper: 'The drawing gets sharper after each guess.',
    field: 'Name a fighter',
    submit: 'Guess',
    left: (guesses: number) => `${guesses} ${guesses === 1 ? 'guess' : 'guesses'} left`,
    unknown: (name: string) => `No fighter called “${name}”. Pick one from the list.`,
    repeated: (name: string) => `You already tried ${name}.`,
    failed: "That didn't go through. Try again.",
    /** The name of the list, for screen readers. */
    yourGuesses: 'Your guesses',
    guess: (number: number) => `Guess ${number}`,
    /** Read aloud in a square: which way the answer is. */
    higher: 'the answer is higher',
    lower: 'the answer is lower',
    right: 'right',
    wrong: 'wrong',
    seeFights: 'See every fight',
    card: "Your card to share. It doesn't give the name away.",
    share: 'Share your card',
    copied: 'Card copied',
    /** The first line of the shared card: "Fighter of the day, Dec 25, 2026: 4/6". `score` is "4" or "X". */
    shared: (day: string, score: string) => `Fighter of the day, ${day}: ${score}/6`,
    next: (hours: number, minutes: number) => `Next fighter in ${hours} h ${minutes} min`,
    run: 'Your run',
    inARow: 'Days in a row',
    solvedOf: 'Solved',
    ofPlayed: (solved: number, played: number) => `${solved} of ${played}`,
    best: 'Best',
    guesses: (count: number) => `${count} ${count === 1 ? 'guess' : 'guesses'}`,
    note: 'Kept in this browser only. No account. A new fighter every day at midnight ET.',
  },
  shareBar: {
    send: 'Send to a friend',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Link copied',
  },
};
