import type { Messages } from '..';

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'Peringkat UFC menurut Elo: pound for pound dan semua divisi',
    description:
      'Siapa yang benar-benar terbaik? Peringkat UFC kami sendiri, dihitung dari setiap hasil sejak 1993: pound for pound dan semua divisi.',
  },
  empty: {
    title: 'Peringkatnya segera hadir',
    text: 'Daftar-daftar pertama akan segera muncul di sini.',
  },
  title: 'Peringkat',
  intro:
    'Di sini tidak ada yang memberi suara. Angka kami hanya datang dari hasil: siapa mengalahkan siapa, dan dengan cara apa.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day: string) => `Pertarungan sampai ${day}`,
  howEloWorks: 'Cara kerja Elo kami',
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'Di halaman ini',
  poundForPound: {
    title: 'Pound for pound',
    text: 'Para petarung terbaik, berapa pun berat badannya. Pria dan wanita tidak pernah bertemu, jadi masing-masing punya daftar sendiri.',
    /** The label of the two buttons that pick the list. */
    list: 'Daftar',
    men: 'Pria',
    women: 'Wanita',
    /** `name` is the list: "Pound for pound pria". */
    seeAll: (fighters: number, name: string) => `Lihat semua ${fighters}: ${name}`,
  },
  divisions: {
    men: 'Divisi pria',
    women: 'Divisi wanita',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top: number, day: string) =>
      `${top} besar dari tiap divisi. Di bawah tiap nama ada posisinya di peringkat versi UFC sendiri per ${day}, hanya sebagai pembanding.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'Peringkat lain',
    leagues: { title: 'Di luar UFC', note: 'Yang terbaik dari PFL, KSW, Oktagon, dan Rizin.' },
    countries: {
      title: 'Per negara',
      note: 'Siapa yang punya petarung terbaik, hari ini dan sepanjang sejarah.',
    },
    teams: {
      title: 'Per tim',
      note: 'Sasana-sasana terbaik saat ini, dan siapa yang berlatih di sana.',
    },
    eras: {
      title: 'Siapa yang menguasai tiap divisi',
      note: 'No. 1 kami di akhir setiap tahun, di samping perebutan gelarnya.',
    },
    timeMachine: {
      title: 'Peringkat pada hari apa pun',
      note: 'Pilih satu hari sejak 1993 dan lihat siapa yang ada di puncak.',
    },
  },
  elo: {
    text: 'Menang, angkanya naik. Kalahkan lawan kuat, naiknya lebih banyak. Cara kamu menang ikut dihitung, begitu juga berapa lama kamu absen.',
    link: 'Baca penjelasan lengkapnya',
  },
  list: {
    /** `name` is the list: "Kelas Ringan", "Pound for pound pria". */
    metaTitle: (name: string) => `Peringkat ${name} UFC menurut Elo`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names: readonly string[], more: number) =>
      `Peringkat kami sendiri, hanya dari hasil: ${names.join(', ')}, dan ${more} lainnya.`,
    all: 'Semua peringkat',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters: number, day: string) =>
      `${fighters} petarung, diurutkan menurut Elo kami. Pertarungan sampai ${day}. <link>Cara kerjanya</link>`,
    /** The label of the links to every other list. */
    lists: 'Peringkat',
    official: (day: string) =>
      `Peringkat UFC adalah yang diterbitkan UFC pada ${day}. Kami menampilkannya sebagai pembanding; peringkat itu tidak mengubah angka kami.`,
  },
};
