import type { Messages } from '..';

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'EloによるUFCランキング：パウンド・フォー・パウンドと全階級',
    description:
      '本当に一番強いのは誰か。1993年以降のすべての結果から出した当サイト独自のUFCランキングです。パウンド・フォー・パウンドと全階級。',
  },
  empty: { title: 'ランキングは準備中です', text: '最初のリストがまもなくここに載ります。' },
  title: 'ランキング',
  intro: 'ここでは誰も投票しません。数字の材料は結果だけです。誰が誰に、どう勝ったか。',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day: string) => `${day}までの試合を反映`,
  howEloWorks: '当サイトのEloの仕組み',
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'このページの内容',
  poundForPound: {
    title: 'パウンド・フォー・パウンド',
    text: '体重に関係なく一番強い選手たちです。男子と女子は対戦しないので、リストを分けています。',
    /** The label of the two buttons that pick the list. */
    list: 'リスト',
    men: '男子',
    women: '女子',
    /** `name` is the list: "Men's pound for pound". */
    seeAll: (fighters: number, name: string) => `全${fighters}人を見る：${name}`,
  },
  divisions: {
    men: '男子の階級',
    women: '女子の階級',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top: number, day: string) =>
      `各階級のトップ${top}です。名前の下は${day}時点のUFC公式ランキングでの順位で、参考として載せています。`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'その他のランキング',
    leagues: { title: 'UFCの外の強者たち', note: 'PFL、KSW、Oktagon、RIZINの上位選手。' },
    countries: { title: '国別', note: '強い選手がそろっている国はどこか。現在と歴代。' },
    teams: { title: 'チーム別', note: '今のトップジムと、そこで練習している選手。' },
    eras: {
      title: '各階級を支配したのは誰か',
      note: '毎年の年末時点の当サイト1位を、タイトルマッチと並べて。',
    },
    timeMachine: {
      title: '好きな日のランキング',
      note: '1993年からの好きな日を選ぶと、その日の上位がわかります。',
    },
  },
  elo: {
    text: '勝てば数字は上がります。強い相手に勝てば、もっと上がります。勝ち方も、ブランクの長さも数字に響きます。',
    link: '詳しい説明を読む',
  },
  list: {
    /** `name` is the list: "Lightweight", "Men's pound for pound". */
    metaTitle: (name: string) => `EloによるUFC${name}ランキング`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names: readonly string[], more: number) =>
      `結果だけから出した当サイト独自のランキング：${names.join('、')}、ほか${more}人。`,
    all: '全ランキング',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters: number, day: string) =>
      `${fighters}人の選手を当サイトのElo順に並べています。${day}までの試合を反映しています。<link>仕組みを見る</link>`,
    /** The label of the links to every other list. */
    lists: 'ランキング',
    official: (day: string) =>
      `UFCランキングは、UFCが${day}に発表したものです。参考として載せているだけで、当サイトの数字には影響しません。`,
  },
};
