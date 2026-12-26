import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'Haberler ve analizler',
  description: 'Bütün haberler, yeniden eskiye.',
  /** Kickers over the title of a list. */
  allStories: 'Bütün haberler',
  section: 'Bölüm',
  topic: 'Konu',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: 'En yeniler',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when: string) => `Güncelleme: ${when}`,
    /** The label of the list of tags, for screen readers. */
    topics: 'Konular',
    share: 'Bu konuda tartışan birini tanıyor musun?',
    /** A button that opens WhatsApp with the link of the story. */
    send: 'Ona gönder →',
    author: 'Yazar hakkında',
    next: 'Sıradaki haber',
  },
};
