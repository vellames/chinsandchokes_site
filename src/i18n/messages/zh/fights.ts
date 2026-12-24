import type { Messages } from '..';

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since: string | undefined) =>
      since ? `${since} 年以来的 UFC 比赛，逐回合` : 'UFC 比赛，逐回合',
    description: (since: string | undefined) =>
      `${since ? `${since} 年以来` : ''}每一场 UFC 比赛的结果、官方计分卡和我们的 AI 裁判。找出决定胜负的那个回合。`,
  },
  title: (since: string) => `${since} 年以来的每一场 UFC 比赛，逐回合`,
  intro: '把官方计分卡和我们的 AI 裁判放在一起看，找出决定比赛的那个回合。',
  empty: {
    title: '比赛解析即将上线',
    text: '第一批赛事很快会出现在这里。',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner: number, decisions: number) =>
      `${decisions.toLocaleString('zh-CN')} 场中的 ${sameWinner.toLocaleString('zh-CN')} 场`,
    text: '判定比赛里，我们的 AI 裁判选出的胜者和官方裁判相同。',
    note: (day: string) => `UFC 赛事统计至 ${day}。我们搭建它的时候，这些计分卡它大多已经见过。`,
  },
  disagreements: {
    title: '它判出不同胜者的比赛',
    official: (result: string) => `官方：<b>${result}</b>`,
    ai: (card: string | null) => `我们的 AI 裁判：<b>${card ?? ''}</b>`,
  },
  eventDay: (event: string, day: string) => `${event}，${day}`,
  browse: {
    label: '浏览比赛',
    results: (total: number, name: string | null) =>
      `${name ? `“${name}”：` : ''}${total.toLocaleString('zh-CN')} 场比赛`,
    search: '查找选手',
    submit: '搜索',
    filter: '筛选比赛',
    /** Chips: short. */
    filters: {
      all: '全部比赛',
      decisions: '打到判定',
      finishes: '终结',
      disagreed: 'AI 裁判看法不同',
    },
    none: (since: string) =>
      `${since} 年以来没有匹配的 UFC 比赛。请检查拼写，或者<link>重新开始</link>。`,
  },
  events: {
    title: (year: string) => `${year} 年赛事`,
    earlier: '更早的年份',
  },
  year: {
    meta: {
      title: (year: string) => `${year} 年 UFC 赛事：结果和计分卡`,
      description: (events: number, year: string) =>
        `我们收录的 ${year} 年全部 ${events} 场 UFC、Contender Series 和 Road to UFC 赛事，附结果、官方计分卡和我们的 AI 裁判。`,
    },
    back: '全部比赛',
    title: (year: string) => `${year} 年赛事`,
    other: '其他年份',
  },
  event: {
    meta: {
      title: (event: string) => `${event} 计分卡，逐回合`,
      description: (fightCount: number, event: string, day: string) =>
        `${event}（${day}）的全部 ${fightCount} 场比赛：结果、官方计分卡和我们的 AI 裁判。`,
    },
    where: (day: string, place: string) =>
      `<link>全部比赛</link> · ${day}${place ? ` · ${place}` : ''}`,
    disagreed: (matchups: string) => `我们的 AI 裁判在 ${matchups} 中判出了不同的胜者。`,
  },
};
