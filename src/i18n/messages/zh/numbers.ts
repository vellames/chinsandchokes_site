import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('zh-CN');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: '用数字看 UFC：比赛如何结束，以及我们 Elo 的检验',
    description: '每个级别、每一年的 UFC 比赛如何结束，以及我们的 Elo 看好的选手实际赢了多少。',
  },
  title: '用数字看 UFC',
  intro: (fights: number, since: string | null) =>
    `比赛如何结束，以及我们的 Elo 看好的选手实际赢了多少。${since ? `数据来自 ${since} 年以来的 ${count(fights)} 场比赛。` : ''}`,
  empty: '第一次导入比赛之后，数字会显示在这里。',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part: number) => `${(100 * part).toFixed(1)}%`,
  elo: {
    title: '我们的 Elo 说得准吗？',
    text: '每场比赛之前，我们的 Elo 会给数字更高的一方一个胜率。如果它说 60%，这位选手 10 场里应该赢 6 场左右。下面是实际发生的情况。',
    favored: (share: string, fights: number) =>
      `在 ${count(fights)} 场比赛里，它看好的选手赢了 ${share}。`,
    columns: {
      chance: '它给的胜率',
      fights: '比赛',
      said: '它说',
      won: '热门获胜',
    },
    band: (from: number, to: number) => (to === 100 ? `${from}% 及以上` : `${from}% 至 ${to}%`),
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights: number) =>
      `只算分出胜负、且双方此前都有超过 ${nights} 个计入评分的比赛夜的比赛：在那之前，一个数字说明不了多少。每个胜率只用到那一晚为止发生的事。一行里比赛不多的时候，几个百分点的差别只是运气。它说的是我们的 Elo 看好谁，不是谁会赢，也不是投注建议。<link>我们的 Elo 如何运作</link>`,
  },
  divisions: {
    title: '每个级别的比赛如何结束',
    text: '在男子选手里，级别越重，以 KO 结束的比赛越多。“判定”一栏指判定或平局。剩下的少数比赛以取消资格结束。',
    name: '级别',
  },
  years: {
    title: '比赛如何结束，逐年',
    text: '早年的比赛很少，起初也没有裁判打分，所以那些年的数字起伏很大。',
    name: '年份',
  },
};
