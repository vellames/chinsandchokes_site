import type { Messages } from '..';

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `进入我们某个级别前 ${top} 名的选手都能得分：第 1 名 ${first} 分，第 2 名 ${second} 分，依次递减，第 ${top} 名 1 分。`;

const through = (day: string | null) => (day ? `比赛统计至 ${day}。` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `，包括 ${names.join('、')}${more ? ' 等' : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: '全部排名',
  empty: {
    title: '榜单即将上线',
    text: '第一次评分更新之后，它会显示在这里。',
  },
  today: '今日',
  /** Short. */
  points: '分',
  names: (names: readonly string[]) => names.join('、'),
  countries: {
    meta: {
      title: 'UFC 国家排名：今日与历史',
      description:
        '哪个国家的 UFC 选手最强？按我们的 Elo 给每个国家排名，既看今天，也看 UFC 历史。',
    },
    title: '国家排名',
    intro: (day: string | null) =>
      `哪个国家的 UFC 选手最强，既看今天，也看历史。点开一个国家可以看到它的选手。${through(day)}`,
    earns,
    best: (count: number, top: number, name: string, rank: number, division: string) =>
      `${count} 人进入前 ${top} 名。最高：${name}，${division}第 ${rank} 名`,
    ever: {
      title: '历史',
      text: (men: number, women: number) =>
        `UFC 历史上最强的 ${men} 位男子和 ${women} 位女子选手里，每个国家各占多少人，按他们达到过的最高 Elo 计算。`,
      /** Short. */
      unit: '位历史最强',
    },
    note: '英格兰、苏格兰、威尔士和北爱尔兰都算作英国，因为我们的数据并不总能把它们分开。国家以每位选手目前登记的为准。',
    all: '全部国家',
  },
  country: {
    metaTitle: (country: string) => `${country}：最强的 UFC 选手，今日与历史`,
    metaDescription: (country: string, names: readonly string[], more: boolean) =>
      `按我们的 Elo 排列的 ${country} UFC 选手，既看今天，也看历史${withNames(names, more)}。`,
  },
  teams: {
    meta: {
      title: '按旗下 UFC 选手排名的 MMA 团队',
      description:
        '现在哪家拳馆的 UFC 选手最强？按我们的 Elo 给每个团队排名，每个团队都有自己的页面。',
    },
    title: '团队排名',
    intro: (day: string | null) =>
      `现在哪家拳馆的 UFC 选手最强。点开一家可以看到谁在那里训练。${through(day)}`,
    earns: (top: number, first: number, second: number, least: number) =>
      `${earns(top, first, second)}一个团队至少要有 ${least} 位这样的选手才会上榜。`,
    best: (count: number, top: number, names: readonly string[], more: number) =>
      `${count} 人进入前 ${top} 名：${names.join('、')}${more > 0 ? `，另有 ${more} 人` : ''}`,
    noAllTime:
      '这里没有历史榜：很多早年的比赛，我们不知道选手当时在哪里训练，所以排出来并不公平。点开一个团队，可以看到它在我们已知比赛里的战绩。',
    all: '所有拥有三位或更多选手的团队',
  },
  team: {
    metaTitle: (team: string) => `${team}：UFC 战绩、选手和比赛`,
    metaDescription: (team: string, names: readonly string[], more: boolean) =>
      `${team} 在 UFC 的表现：胜、负、比赛，以及按我们的 Elo 排列的选手${withNames(names, more)}。`,
  },
};
