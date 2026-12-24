import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: '对比两位 UFC 选手',
    description: '任选两位选手：我们的 Elo 看好谁，数据并排对比，以及两人的共同对手。',
  },
  title: '对比两位选手',
  intro: '看看我们的 Elo 看好谁，数据并排对比，以及两人面对共同对手时的结果。',
  same: '两边是同一位选手。请把其中一边换成别人。',
  which: (name: string) => `哪一位“${name}”？`,
  none: (name: string) => `没有选手与“${name}”匹配。请检查拼写，或者只输入姓氏试试。`,
  notListed: '不在列表里？请输入全名。',
  topTwo: '我们的第 1 名对第 2 名',
  versus: (a: string, b: string) => `${a} vs ${b}`,
  matchup: {
    meta: {
      title: (a: string, b: string, favored: boolean) =>
        `${a} vs ${b}：${favored ? '我们的 Elo 看好谁' : '并排对比'}`,
      description: (a: string, b: string) =>
        `${a} 与 ${b} 并排对比：Elo、战绩、臂展、打击、抱摔，以及两人的共同对手。`,
    },
    share: (a: string, b: string, favored: boolean) =>
      `${a} vs ${b}${favored ? '：谁会赢？' : '，并排对比'}`,
    onThisPage: '本页内容',
    /** Chips: short. */
    parts: {
      tape: '数据对比',
      meetings: '两人交过手',
      shared: '共同对手',
      latest: '最近比赛',
      careers: '历年 Elo',
    },
    metTimes: (times: number) => `两人交过 ${times} 次手`,
    eventDay: (event: string, day: string) => `${event}，${day}`,
    gaps: {
      title: '两人差距最大的地方',
      text: '两人之间最大的几处差距，来自下面的数据。',
    },
    shared: {
      title: (opponents: number) => `${opponents} 位共同对手`,
      against: '对手',
    },
    careers: {
      title: '我们 Elo 里的两段生涯',
      text: '每场比赛刚结束时我们的 Elo。',
      chart: (a: string, b: string) => `${a} 和 ${b} 每场比赛后的 Elo`,
    },
    chanceNote:
      '这个胜率只来自我们的 Elo：谁赢了谁，怎么赢的。它不了解风格、伤病、年龄，也不知道谁是临时接战。在对 2021 年以来比赛的检验中，我们给出 60% 到 70% 胜率的热门，实际赢了 66%。这不是投注建议。',
  },
};
