import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'Notizie e analisi',
  description: 'Tutti gli articoli, dal più recente.',
  allStories: 'Tutti gli articoli',
  section: 'Sezione',
  topic: 'Tema',
  latest: 'Ultimi',
  article: {
    updated: (when: string) => `Aggiornato: ${when}`,
    topics: 'Temi',
    share: 'Conosci qualcuno che ne ha discusso?',
    send: 'Mandaglielo →',
    author: "Chi ha scritto l'articolo",
    next: 'Leggi anche',
  },
};
