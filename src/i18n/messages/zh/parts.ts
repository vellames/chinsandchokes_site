import type { Messages } from '..';

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    home: (siteName: string) => `${siteName} — 首页`,
  },
  coverImage: {
    /** A badge: short. */
    video: '视频',
  },
  fighterPhoto: {
    alt: (name: string) => `${name} 的画像`,
  },
  /** `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: '胜', label: '胜' },
    loss: { letter: '负', label: '负' },
    draw: { letter: '平', label: '平局' },
    no_contest: { letter: 'NC', label: '无结果' },
  },
  recentForm: {
    last: (count: number) => `近 ${count} 场`,
    label: (count: number) => `最近 ${count} 场比赛，从最新的开始`,
    against: {
      win: (opponent: string) => `胜 ${opponent}`,
      loss: (opponent: string) => `负 ${opponent}`,
      draw: (opponent: string) => `平 ${opponent}`,
      no_contest: (opponent: string) => `对阵 ${opponent}，无结果`,
    },
  },
  articleMeta: {
    minRead: (minutes: number) => `阅读约 ${minutes} 分钟`,
  },
  pagination: {
    label: '分页',
    newer: '较新',
    older: '较早',
    pageOf: (page: number, pageCount: number) => `第 ${page} 页，共 ${pageCount} 页`,
  },
  pageActions: {
    label: '本页内容',
  },
  fighterSearch: {
    label: '查找选手',
    submit: '搜索',
  },
  skeleton: {
    loading: '加载中',
  },
  eloReason: {
    chance: (name: string) => `${name} 的胜率，按我们的 Elo`,
    chanceValue: (percent: number) => `${percent}%`,
    weight: '这个结果的分量',
    weightValue: (weight: number) => `${weight}/100`,
  },
  eloExample: {
    /** `<word>` is the small word between the two numbers, spaces included. */
    change: (before: number, after: number) =>
      `<before>${before}</before><word> 至 </word><after>${after}</after>`,
  },
  eloLines: {
    dashed: '虚线：超过两年没有计入我们 Elo 的比赛。',
  },
  fightTeams: {
    unknown: '我们不知道当时所在的团队',
    /** Each gym goes in its own `<teamN>` mark, which becomes a link. */
    trainedAt: (teams: readonly { name: string; move: 'joined' | 'left' | null }[]) =>
      `当时训练于 ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? `（当年${move === 'joined' ? '加入' : '离开'}）` : ''}`,
        )
        .join('、')}`,
  },
  photoCredits: {
    intro: () => '画像由 AI 根据照片绘制。',
  },
  eraStrip: {
    label: (division: string, from: number, to: number, titles: boolean) =>
      `${division}，${from} 至 ${to}：我们每一年的第 1 名，并标出各个时代${
        titles ? '，以及同一位选手是否也是最近一场冠军战的胜者' : ''
      }`,
    legend: {
      era: (years: number) => `一个时代：连续 ${years} 年或更久排在我们的第 1 名`,
      other: '排在我们的第 1 名 1 到 2 年',
      sameTitle: '同一位选手也是最近一场冠军战的胜者',
      /** Follows `sameTitle` in the legend. */
      otherTitle: '胜者另有其人',
      noTitle: '还没有冠军战',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    latest: '最新',
    sections: '新闻栏目',
    stories: '报道',
    empty: {
      title: '这里还没有内容',
      text: '新的报道一发布就会出现在这里。',
    },
  },
};
