import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: '뉴스와 분석',
  description: '모든 기사, 최신순.',
  /** Kickers over the title of a list. */
  allStories: '모든 기사',
  section: '섹션',
  topic: '주제',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: '최신',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when) => `${when} 업데이트`,
    /** The label of the list of tags, for screen readers. */
    topics: '주제',
    share: '이 문제로 입씨름한 친구가 있나요?',
    /** A button that opens WhatsApp with the link of the story. */
    send: '그 친구에게 보내기 →',
    author: '글쓴이 소개',
    next: '다음에 읽을 기사',
  },
};
