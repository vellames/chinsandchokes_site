import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'Nyheter och analyser',
  description: 'Alla artiklar, senaste först.',
  /** Kickers over the title of a list. */
  allStories: 'Alla artiklar',
  section: 'Avdelning',
  topic: 'Ämne',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: 'Senaste',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when) => `Uppdaterad ${when}`,
    /** The label of the list of tags, for screen readers. */
    topics: 'Ämnen',
    share: 'Känner du någon som har tjafsat om det här?',
    /** A button that opens WhatsApp with the link of the story. */
    send: 'Skicka den till dem →',
    author: 'Om skribenten',
    next: 'Läs härnäst',
  },
};
