import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'Nieuws en analyses',
  description: 'Alle artikelen, de nieuwste eerst.',
  /** Kickers over the title of a list. */
  allStories: 'Alle artikelen',
  section: 'Rubriek',
  topic: 'Onderwerp',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: 'Nieuwste',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when: string) => `Bijgewerkt op ${when}`,
    /** The label of the list of tags, for screen readers. */
    topics: 'Onderwerpen',
    share: 'Ken je iemand die hierover in discussie ging?',
    /** A button that opens WhatsApp with the link of the story. */
    send: 'Stuur het door →',
    author: 'Over de auteur',
    next: 'Lees hierna',
  },
};
