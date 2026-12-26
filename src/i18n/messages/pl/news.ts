import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'Wiadomości i analizy',
  description: 'Wszystkie artykuły, od najnowszego.',
  /** Kickers over the title of a list. */
  allStories: 'Wszystkie artykuły',
  section: 'Dział',
  topic: 'Temat',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: 'Najnowsze',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when) => `Aktualizacja: ${when}`,
    /** The label of the list of tags, for screen readers. */
    topics: 'Tematy',
    share: 'Znasz kogoś, kto się o to kłócił?',
    /** A button that opens WhatsApp with the link of the story. */
    send: 'Wyślij mu to →',
    author: 'O autorze',
    next: 'Czytaj dalej',
  },
};
