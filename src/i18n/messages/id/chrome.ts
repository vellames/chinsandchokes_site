import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: 'Dari striking sampai grappling',
  description:
    'Elo untuk setiap petarung UFC, juri AI untuk setiap ronde, dan berita pertarungan yang penting.',
  skipToContent: 'Langsung ke konten',
  header: {
    sections: 'Rubrik',
    rankings: 'Peringkat',
    fighters: 'Petarung',
    compare: 'Bandingkan',
    aiJudge: 'Juri AI',
    news: 'Berita',
    records: 'Rekor',
    eras: 'Era',
    findFighter: 'Cari petarung',
  },
  footer: {
    theme: 'Tema',
    explore: 'Jelajahi',
    follow: 'Ikuti',
    rss: 'Feed RSS',
    links: {
      rankings: 'Peringkat Elo',
      leagues: 'Peringkat PFL, KSW, Oktagon, dan Rizin',
      elo: 'Cara kerja Elo kami',
      countries: 'Peringkat per negara',
      teams: 'Peringkat per tim',
      records: 'Angka terbaik dan kejutan terbesar',
      numbers: 'Bagaimana pertarungan berakhir, dan Elo kami diuji',
      eras: 'Siapa yang menguasai tiap divisi',
      fighters: 'Semua petarung',
      compare: 'Bandingkan dua petarung',
      fights: 'Pertarungan, ronde demi ronde',
      judge: 'Cara kerja juri AI kami',
      judges: 'Juri UFC dalam angka',
      closest: 'Pertarungan paling ketat yang pernah dinilai juri',
      timeMachine: 'Peringkat pada hari apa pun',
      path: 'Jalur antara dua petarung',
      daily: 'Petarung hari ini',
      news: 'Berita dan analisis',
    },
  },
  notFound: {
    title: 'Sudah tap out',
    text: 'Halaman ini tidak ada, atau artikelnya sudah diturunkan.',
    home: 'Kembali ke halaman depan',
  },
};
