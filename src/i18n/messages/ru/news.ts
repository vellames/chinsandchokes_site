import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'Новости и разборы',
  description: 'Все материалы, сначала новые.',
  /** Kickers over the title of a list. */
  allStories: 'Все материалы',
  section: 'Раздел',
  topic: 'Тема',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: 'Свежее',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when: string) => `Обновлено ${when}`,
    /** The label of the list of tags, for screen readers. */
    topics: 'Темы',
    share: 'Знаете, кто об этом спорил?',
    /** A button that opens WhatsApp with the link of the story. */
    send: 'Отправить ссылку →',
    author: 'Об авторе',
    next: 'Читайте дальше',
  },
};
