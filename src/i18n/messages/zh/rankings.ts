import type { Messages } from '..';

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'UFC Elo 排名：P4P 和每个级别',
    description:
      '到底谁最强？我们自己的 UFC 排名，由 1993 年以来的每一个结果算出：P4P 和所有级别。',
  },
  empty: { title: '排名即将上线', text: '第一批榜单很快会出现在这里。' },
  title: '排名',
  intro: '这里没有人投票。我们的数字只来自比赛结果：谁赢了谁，怎么赢的。',
  through: (day: string) => `比赛统计至 ${day}`,
  howEloWorks: '我们的 Elo 如何运作',
  onThisPage: '本页内容',
  poundForPound: {
    title: 'P4P',
    text: '不论体重，谁最强。男女选手从不交手，所以各有一份榜单。',
    list: '榜单',
    men: '男子',
    women: '女子',
    seeAll: (fighters: number, name: string) => `查看全部 ${fighters} 位：${name}`,
  },
  divisions: {
    men: '男子级别',
    women: '女子级别',
    official: (top: number, day: string) =>
      `每个级别的前 ${top} 名。每个名字下面是该选手在 UFC 官方排名（${day}）里的位置，仅供参考。`,
  },
  more: {
    /** A chip: short. */
    chip: '更多排名',
    leagues: { title: 'UFC 之外', note: 'PFL、KSW、Oktagon 和 Rizin 的最强选手。' },
    countries: { title: '按国家', note: '谁的选手最强，既看今天，也看历史。' },
    teams: { title: '按团队', note: '眼下最强的拳馆，以及谁在那里训练。' },
    eras: {
      title: '谁统治过每个级别',
      note: '每年年底我们的第 1 名，旁边是冠军战。',
    },
    timeMachine: { title: '任意一天的排名', note: '选 1993 年以来的任意一天，看看当时谁在榜首。' },
  },
  elo: {
    text: '赢了数字就涨。击败强手，涨得更多。怎么赢的也算数，离开赛场多久也算数。',
    link: '阅读完整说明',
  },
  list: {
    metaTitle: (name: string) => `UFC ${name} Elo 排名`,
    metaDescription: (names: readonly string[], more: number) =>
      `我们自己的排名，只看比赛结果：${names.join('、')}，另有 ${more} 人。`,
    all: '全部排名',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters: number, day: string) =>
      `${fighters} 位选手，按我们的 Elo 排列。比赛统计至 ${day}。<link>了解运作方式</link>`,
    lists: '排名',
    official: (day: string) =>
      `UFC 排名是 UFC 在 ${day} 公布的那一份。我们把它放在这里作参考；它不会改变我们的数字。`,
  },
};
