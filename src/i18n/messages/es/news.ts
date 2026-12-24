import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'Noticias y análisis',
  description: 'Todas las notas, de la más reciente a la más antigua.',
  /** Kickers over the title of a list. */
  allStories: 'Todas las notas',
  section: 'Sección',
  topic: 'Tema',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: 'Lo último',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when) => `Actualizado: ${when}`,
    /** The label of the list of tags, for screen readers. */
    topics: 'Temas',
    share: '¿Conoces a alguien que discutió por esto?',
    /** A button that opens WhatsApp with the link of the story. */
    send: 'Envíaselo →',
    author: 'Sobre el autor',
    next: 'Sigue leyendo',
  },
};
