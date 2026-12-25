import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: '从站立打击到地面缠斗',
  description: '每位 UFC 选手都有一个 Elo，每个回合都有 AI 裁判打分，还有值得一看的格斗新闻。',
  skipToContent: '跳到正文',
  header: {
    sections: '栏目',
    rankings: '排名',
    fighters: '选手',
    compare: '对比',
    aiJudge: 'AI 裁判',
    news: '新闻',
    records: '纪录',
    eras: '时代',
    findFighter: '查找选手',
  },
  footer: {
    theme: '主题',
    explore: '探索',
    follow: '关注',
    rss: 'RSS 订阅',
    links: {
      rankings: 'Elo 排名',
      leagues: 'PFL、KSW、Oktagon 和 Rizin 排名',
      elo: '我们的 Elo 如何运作',
      countries: '国家排名',
      teams: '团队排名',
      records: '最高数字与最大冷门',
      numbers: '比赛如何结束，以及我们 Elo 的检验',
      eras: '谁统治过每个级别',
      fighters: '全部选手',
      compare: '对比两位选手',
      fights: '比赛，逐回合',
      judge: '我们的 AI 裁判如何运作',
      judges: '用数字看 UFC 裁判',
      closest: '最胶着的比赛',
      timeMachine: '任意一天的排名',
      path: '两位选手间的胜利之路',
      daily: '每日选手',
      news: '新闻与解析',
    },
    legal: (siteName: string) =>
      `© ${siteName}。照片的署名见各页面，选手画像的来源见<credits>图片来源</credits>。比赛数据：UFCalendar。本站与 UFC 没有关联：我们的 Elo 和 AI 裁判不是官方排名，也不是官方计分卡。`,
  },
  notFound: {
    title: '拍垫认输',
    text: '这个页面不存在，或者这篇报道已被撤下。',
    home: '回到首页',
  },
};
