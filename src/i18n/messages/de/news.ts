import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'News und Analysen',
  description: 'Alle Artikel, die neuesten zuerst.',
  /** Kickers over the title of a list. */
  allStories: 'Alle Artikel',
  section: 'Rubrik',
  topic: 'Thema',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: 'Neueste',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when) => `Aktualisiert: ${when}`,
    /** The label of the list of tags, for screen readers. */
    topics: 'Themen',
    share: 'Kennst du jemanden, der darüber gestritten hat?',
    /** A button that opens WhatsApp with the link of the story. */
    send: 'Schick es weiter →',
    author: 'Über den Autor',
    next: 'Als Nächstes lesen',
  },
};
