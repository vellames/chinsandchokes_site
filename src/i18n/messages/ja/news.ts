import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'ニュースと解説',
  description: 'すべての記事を新しい順に。',
  /** Kickers over the title of a list. */
  allStories: 'すべての記事',
  section: 'セクション',
  topic: 'トピック',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: '最新',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when: string) => `${when}更新`,
    /** The label of the list of tags, for screen readers. */
    topics: 'トピック',
    share: 'この話で言い合いになった相手はいませんか？',
    /** A button that opens WhatsApp with the link of the story. */
    send: 'その人に送る →',
    author: '著者について',
    next: '次に読む',
  },
};
