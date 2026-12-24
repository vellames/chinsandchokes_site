import type { Messages } from '..';

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'テーマ',
    system: 'システム',
    light: 'ライト',
    dark: 'ダーク',
    lightTheme: 'ライトテーマ',
    darkTheme: 'ダークテーマ',
  },
  language: '言語',
  error: {
    kicker: '問題が発生しました',
    title: 'ブレイクがかかりました',
    text: 'このページを読み込めませんでした。少し待ってからもう一度お試しください。',
    retry: 'もう一度試す',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak: number, when: string) => `ピーク${peak}（${when}）`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right: boolean, name: string, points: number) =>
      `${right ? '正解' : '残念'}。${name}のピークのほうが${points}ポイント上でした。`,
    sideBySide: '2人を並べて見る',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name: string) => `${name}の試合ごとのElo。左右の矢印キーで1試合ずつ読み上げます。`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point: {
      day: string;
      result: string;
      opponent: string;
      elo: number;
      change: string;
    }) => `${point.day}：${point.opponent}戦、${point.result}、Elo ${point.elo}、${point.change}`,
    /** Title of the panel: "Win vs. Islam Makhachev". */
    versus: (result: string, opponent: string) => `${result} vs. ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo: number) => `当日のElo ${elo}`,
    /** Next to the change of the night: "+12 to Elo 1650". */
    toElo: (elo: number) => `→ Elo ${elo}`,
    roundByRound: 'ラウンドごとに見る',
    /** The three below are the legend of the dots: keep them short. */
    won: '勝ち',
    lostOrDrew: '負け・引き分け',
    titleWon: 'タイトルマッチ勝利',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: '表示',
    /** What a screen reader says of a button: "UFC, 12 fights". */
    option: (label: string, count: number) => `${label}、${count.toLocaleString('ja')}試合`,
  },
  roundExplorer: {
    choose: 'ラウンドを選ぶ',
    round: (number: number) => `第${number}ラウンド`,
    /** The tab itself: as short as it gets. */
    tab: (number: number) => `R${number}`,
  },
  shareBar: {
    send: '友だちに送る',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'リンクをコピーしました',
  },
};
