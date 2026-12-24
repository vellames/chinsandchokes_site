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
  shareBar: {
    send: 'Send to a friend',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Link copied',
  },
};
