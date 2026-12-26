import type { Messages } from '..';

/** The lists of stories (`/news`, a category, a tag) and the page of one story. Stories themselves are not translated. */
export const news: Messages['news'] = {
  title: 'Berita dan analisis',
  description: 'Semua artikel, dari yang terbaru.',
  /** Kickers over the title of a list. */
  allStories: 'Semua artikel',
  section: 'Rubrik',
  topic: 'Topik',
  /** The link to the list of every story, next to the categories. Must stay short. */
  latest: 'Terbaru',
  article: {
    /** `when` is a date and time, already written out. */
    updated: (when: string) => `Diperbarui ${when}`,
    /** The label of the list of tags, for screen readers. */
    topics: 'Topik',
    share: 'Kenal seseorang yang pernah berdebat soal ini?',
    /** A button that opens WhatsApp with the link of the story. */
    send: 'Kirim kepadanya →',
    author: 'Tentang penulis',
    next: 'Baca selanjutnya',
  },
};
