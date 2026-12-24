/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news = {
  title: 'News and breakdowns',
  description: 'Every story, newest first.',
  /** Kickers over the title of a list. */
  allStories: 'All stories',
  section: 'Section',
  topic: 'Topic',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: 'Latest',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when: string) => `Updated ${when}`,
    /** The label of the list of tags, for screen readers. */
    topics: 'Topics',
    share: 'Know someone who argued about this?',
    /** A button that opens WhatsApp with the link of the story. */
    send: 'Send it to them →',
    author: 'About the author',
    next: 'Read next',
  },
};
