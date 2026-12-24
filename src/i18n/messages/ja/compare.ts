import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'UFCの選手2人を比較',
    description:
      '好きな2人を選んでください。当サイトのEloがどちらを有利と見るか、並べた数字、共通の対戦相手がわかります。',
  },
  title: '2人の選手を比較',
  intro: '当サイトのEloがどちらを有利と見るか、並べた数字、共通の対戦相手との結果を見られます。',
  same: '同じ選手が2回選ばれています。片方を別の選手にしてください。',
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name: string) => `どの「${name}」ですか？`,
  none: (name: string) =>
    `「${name}」に当てはまる選手がいません。つづりを確かめるか、姓だけで試してください。`,
  /** Under a list of choices that was cut. */
  notListed: 'リストにいませんか？フルネームを入力してください。',
  topTwo: '当サイトの1位 vs. 2位',
  versus: (a: string, b: string) => `${a} vs. ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a: string, b: string, favored: boolean) =>
        `${a} vs. ${b}：${favored ? '当サイトのEloが有利と見るのは' : '並べて比較'}`,
      description: (a: string, b: string) =>
        `${a}と${b}を並べて比較：Elo、戦績、リーチ、打撃、テイクダウン、共通の対戦相手。`,
    },
    /** The text that goes with a shared link. */
    share: (a: string, b: string, favored: boolean) =>
      `${a} vs. ${b}${favored ? '：勝つのはどっち？' : '、並べて比較'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'このページの内容',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'データ比較',
      /** Also the title of the section when they met once. */
      meetings: '過去の対戦',
      shared: '共通の相手',
      latest: '最近の試合',
      careers: 'Eloの推移',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times: number) => `過去に${times}回対戦`,
    eventDay: (event: string, day: string) => `${event}、${day}`,
    gaps: {
      title: '差が一番大きいところ',
      text: '下の数字のうち、2人の差が特に大きいものです。',
    },
    shared: {
      title: (opponents: number) => `共通の対戦相手${opponents}人`,
      /** A column header: the opponent both fought. */
      against: '対戦相手',
    },
    careers: {
      title: '当サイトのEloで見る2人のキャリア',
      text: '各試合直後の当サイトのEloです。',
      /** The name of the chart, for screen readers. */
      chart: (a: string, b: string) => `${a}と${b}の試合ごとのElo`,
    },
    chanceNote:
      'この確率は当サイトのEloだけから出しています。誰が誰に、どう勝ったかです。スタイルも、ケガも、年齢も、急なオファーかどうかも知りません。2021年以降の試合でテストしたところ、60%から70%と出した有利な選手は66%の割合で勝ちました。賭けの助言ではありません。',
  },
};
