import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: '新闻与解析',
  description: '全部报道，从最新的开始。',
  allStories: '全部报道',
  section: '栏目',
  topic: '话题',
  /** Short. */
  latest: '最新',
  article: {
    updated: (when: string) => `更新于 ${when}`,
    topics: '话题',
    share: '有朋友为这事争论过吗？',
    send: '发给他们 →',
    author: '关于作者',
    next: '接着读',
  },
};
