import type { Messages } from '..';

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name: string) => `${name}: rekor, statistik, dan semua pertarungan`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name: string, record: string | null, fights: number) =>
      `${name}${record ? ` punya rekor profesional ${record}` : ''}. ${fights} pertarungan ronde demi ronde, dengan kartu skor resmi dan juri AI kami.`,
  },
  /** The main button. */
  compare: 'Bandingkan dengan petarung lain',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'Elo dari tahun ke tahun',
    numbers: 'Statistik',
    teams: 'Tim',
  },
  /** A chip and the title of its section. */
  everyFight: 'Semua pertarungan',
  /** A chip and the title of its section. */
  keepExploring: 'Jelajahi terus',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: 'Berapa nilai tiap malam di Elo kami. Buka “Kenapa” untuk melihat dari mana poinnya datang. “Sebelum yang berikutnya” adalah pergerakan angka di antara dua pertarungan: saat lawan lama menang, pertarungan melawannya dihitung lebih besar, dan saat ia kalah, lebih kecil.',
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      'Pertarungan di promotor lain juga ada di sini. Semuanya dihitung di Elo kami dengan 41% dari bobot pertarungan UFC, dan muncul di “Sebelum yang berikutnya” serta di angka yang dibawa pendatang baru.',
    older: (fights: number) => `Tampilkan ${fights} pertarungan yang lebih lama`,
    note: 'Poin dan Elo sesudahnya hanya memakai apa yang sudah terjadi sampai malam itu. Hasil lain di malam yang sama ikut dihitung, jadi sesekali sebuah kemenangan malah mengurangi beberapa poin. No contest dan diskualifikasi tidak dihitung. Turnamen lama punya beberapa pertarungan dalam semalam: perubahan untuk sepanjang malam itu ada di pertarungan terakhir.',
  },
  stories: (name: string) => `Artikel tentang ${name}`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name: string, rival: string) => `${name} vs. ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival: string, rank: number) =>
        `Siapa yang diunggulkan Elo kami hari ini. ${rival} adalah No. ${rank} kami.`,
    },
    ranking: {
      title: (division: string) => `Peringkat ${division}`,
      note: (fighters: number) => `Semua ${fighters} petarung, menurut Elo kami.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division: string) => `Era ${division}`,
      note: 'No. 1 kami di akhir setiap tahun, di samping perebutan gelarnya.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place: number) => `No. ${place} di daftar Elo tertinggi sepanjang masa`,
      note: 'Lihat angka terbaik dan kejutan terbesar.',
    },
    disagreed: {
      title: 'Di mana juri AI kami berbeda pendapat',
      note: (decisions: number) => `${decisions} keputusan juri dengan pemenang berbeda.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: 'Petarung seni bela diri campuran',
    height: (inches: number) => `${inches} in`,
  },
};
