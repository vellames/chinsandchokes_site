import type { Messages } from '..';
import { formatNumber } from '@/core/format';

const number = (value: number) => formatNumber(value, 'ja');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'UFC以外で一番強いのは誰か。PFL、KSW、Oktagon、RIZINのランキング',
    description: 'PFL、KSW、Oktagon、RIZINの当サイト独自の階級別ランキング。材料は結果だけです。',
  },
  empty: { title: 'ランキングは準備中です', text: '最初のリストがまもなくここに載ります。' },
  /** The way back to the UFC rankings. */
  ufc: 'UFCランキング',
  title: 'UFCの外の強者たち',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day: string) =>
    `PFL、KSW、Oktagon、RIZINで一番強いのは誰か。当サイトのUFCランキングと同じEloで、材料は結果だけです。${day}までの試合を反映。`,
  /** The label of the links to each promotion. */
  promotions: '団体',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent: number, fights: number, since: number) =>
    `${since}年以降の${number(fights)}試合で、当サイトのEloが有利とした選手の勝率は${percent}%です。`,
  /** The title of the list of leaders. */
  leaders: (name: string) => `${name}の各階級1位`,
  seeAll: (name: string) => `${name}のランキングを見る`,
  how: {
    title: '載る条件',
    who: 'その団体で2試合以上戦い、最後の試合が過去18か月以内で、その後に他団体での試合が確認されていないこと。こうした選手が5人以上いる階級だけを載せています。',
    missing:
      '数字は過去の試合で検証しました。各試合の予想には、それより前の結果だけを使っています。引退や移籍をしたばかりの選手が残っていることもあります。',
    link: '当サイトのEloの仕組み',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name: string) => `Eloによる${name}ランキング`,
    metaDescription: (name: string, divisions: number) =>
      `${name}の${divisions}階級の上位選手を当サイトのEloで紹介。材料は結果だけで、数字ごとの誤差も示します。`,
    all: 'すべての団体',
    title: (name: string) => `${name}ランキング`,
    intro: (name: string, day: string) =>
      `当サイトのEloによる各階級のトップ10です。${name}の試合だけでなく、確認できたプロの試合をすべて数えています。${day}までの試合を反映。`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points: number) =>
      `Eloの下の数字は誤差です。3回に2回は、本当の実力がこの範囲に入るはずです。ここでは通常±${points}ほどなので、リストで隣り合う選手の差ははっきりしないことがよくあります。`,
    note: '戦績はこの団体での試合だけです。UFCで戦ったことのある選手のページには、UFCでの最後の試合後のEloが載るため、数字が違うことがあります。',
  },
  table: {
    fighter: '選手',
    elo: '当サイトのElo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record: string, day: string) => `この団体で${record}、最終試合${day}`,
  },
};
