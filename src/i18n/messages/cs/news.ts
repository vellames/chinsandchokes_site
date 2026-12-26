import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'Zprávy a rozbory',
  description: 'Všechny články, od nejnovějšího.',
  /** Kickers over the title of a list. */
  allStories: 'Všechny články',
  section: 'Sekce',
  topic: 'Téma',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: 'Nejnovější',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when) => `Aktualizováno ${when}`,
    /** The label of the list of tags, for screen readers. */
    topics: 'Témata',
    share: 'Znáte někoho, kdo se o tohle hádal?',
    /** A button that opens WhatsApp with the link of the story. */
    send: 'Pošlete mu to →',
    author: 'O autorovi',
    next: 'Čtěte dál',
  },
};
