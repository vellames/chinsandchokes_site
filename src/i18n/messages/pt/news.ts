import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'Notícias e análises',
  description: 'Todas as matérias, da mais recente à mais antiga.',
  /** Kickers over the title of a list. */
  allStories: 'Todas as matérias',
  section: 'Seção',
  topic: 'Assunto',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: 'Últimas',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when: string) => `Atualizado em ${when}`,
    /** The label of the list of tags, for screen readers. */
    topics: 'Assuntos',
    share: 'Conhece alguém que discutiu por causa disso?',
    /** A button that opens WhatsApp with the link of the story. */
    send: 'Mande para essa pessoa →',
    author: 'Sobre o autor',
    next: 'Leia em seguida',
  },
};
