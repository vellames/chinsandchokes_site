import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'Actus et analyses',
  description: 'Tous les articles, du plus récent au plus ancien.',
  /** Kickers over the title of a list. */
  allStories: 'Tous les articles',
  section: 'Rubrique',
  topic: 'Sujet',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: 'Récents',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when: string) => `Mis à jour le ${when}`,
    /** The label of the list of tags, for screen readers. */
    topics: 'Sujets',
    share: "Vous connaissez quelqu'un qui s'est disputé là-dessus\u00a0?",
    /** A button that opens WhatsApp with the link of the story. */
    send: 'Envoyez-lui →',
    author: "À propos de l'auteur",
    next: 'À lire ensuite',
  },
};
