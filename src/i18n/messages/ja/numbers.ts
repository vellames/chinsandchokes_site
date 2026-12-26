import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('ja');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: '数字で見るUFC：試合の決着と、当サイトのEloの答え合わせ',
    description:
      'UFCの試合が階級ごと、年ごとにどう決着するのか。そして当サイトのEloが有利と見た選手が実際にどれくらい勝ったのか。',
  },
  title: '数字で見るUFC',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights: number, since: string | null) =>
    `試合がどう決着するのか、そして当サイトのEloが有利と見た選手が実際にどれくらい勝ったのかを見ます。${since ? `${since}年以降の${count(fights)}試合が対象です。` : ''}`,
  empty: '試合を最初に取り込んだあと、ここに数字が表示されます。',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part: number) => `${(100 * part).toFixed(1)}%`,
  elo: {
    title: '当サイトのEloは当たっているのか？',
    text: '試合の前に、当サイトのEloは数字が上の選手に勝利確率を出します。60%と出たなら、その選手は10試合のうち6試合ほど勝つはずです。実際の結果は次のとおりです。',
    /** `share` is a percentage already written out: "64.2%". */
    favored: (share: string, fights: number) =>
      `${count(fights)}試合のうち、有利と見た選手が勝ったのは${share}でした。`,
    /** Column headers. */
    columns: {
      chance: '出した確率',
      fights: '試合数',
      said: '予想',
      won: '有利な側の勝ち',
    },
    /** A range of chances, in percent. */
    band: (from: number, to: number) => (to === 100 ? `${from}%以上` : `${from}%〜${to}%`),
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights: number) =>
      `対象は勝者が決まった試合のうち、両選手ともレーティング対象の試合日が${nights}回を超えていたものだけです。それより前の数字は、あまり当てになりません。どの確率も、その夜までに起きたことだけを使っています。試合数の少ない行では、数ポイントの差は運です。これは当サイトのEloがどちらを有利と見るかであって、どちらが勝つかではありません。賭けの助言でもありません。<link>当サイトのEloの仕組み</link>`,
  },
  divisions: {
    title: '階級ごとの決着',
    text: '男子では、階級が重いほどKOで終わる試合が増えます。「判定」は判定決着か引き分けのことです。残りのわずかな試合は反則決着です。',
    /** Column header. */
    name: '階級',
  },
  years: {
    title: '年ごとの決着',
    text: '初期は試合数が少なく、最初はジャッジもいなかったので、数字が大きく上下します。',
    /** Column header. */
    name: '年',
  },
};
