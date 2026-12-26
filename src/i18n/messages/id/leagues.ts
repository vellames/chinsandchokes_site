import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('id-ID');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'Siapa yang terbaik di luar UFC? Peringkat PFL, KSW, Oktagon, dan Rizin',
    description:
      'Peringkat kami sendiri untuk PFL, KSW, Oktagon, dan Rizin, divisi demi divisi, hanya dari hasil pertarungan.',
  },
  empty: {
    title: 'Peringkatnya segera hadir',
    text: 'Daftar-daftar pertama akan segera muncul di sini.',
  },
  /** The way back to the UFC rankings. */
  ufc: 'Peringkat UFC',
  title: 'Di luar UFC',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day: string) =>
    `Siapa yang terbaik di PFL, KSW, Oktagon, dan Rizin? Elo yang sama dengan peringkat UFC kami, hanya dari hasil pertarungan. Pertarungan sampai ${day}.`,
  /** The label of the links to each promotion. */
  promotions: 'Promotor',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent: number, fights: number, since: number) =>
    `Sejak ${since}, petarung yang diunggulkan Elo kami memenangi ${percent}% dari ${number(fights)} pertarungan.`,
  /** The title of the list of leaders. */
  leaders: (name: string) => `No. 1 tiap divisi ${name}`,
  seeAll: (name: string) => `Lihat peringkat ${name}`,
  how: {
    title: 'Siapa yang masuk',
    who: 'Seorang petarung butuh dua pertarungan di promotor itu, yang terakhir dalam 18 bulan terakhir, dan tidak ada pertarungan sesudahnya di tempat lain yang kami ketahui. Sebuah divisi butuh lima petarung seperti itu.',
    missing:
      'Kami menguji angka-angkanya pada pertarungan lampau, hanya memakai apa yang sudah terjadi sebelum masing-masing. Petarung yang baru saja pensiun atau pindah promotor masih bisa ada di sebuah daftar.',
    link: 'Cara kerja Elo kami',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name: string) => `Peringkat ${name} menurut Elo`,
    metaDescription: (name: string, divisions: number) =>
      `Yang terbaik dari ${name} di ${divisions} divisi, menurut Elo kami: hanya dari hasil pertarungan, dengan margin tiap angka.`,
    all: 'Semua promotor',
    title: (name: string) => `Peringkat ${name}`,
    intro: (name: string, day: string) =>
      `10 besar tiap divisi menurut Elo kami. Semua pertarungan profesional yang kami ketahui dihitung, bukan hanya yang di ${name}. Pertarungan sampai ${day}.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points: number) =>
      `Angka di bawah tiap Elo adalah marginnya. Dua dari tiga kali, level sebenarnya seharusnya ada di dalam margin itu. Di sini biasanya sekitar ±${points}, jadi dua nama yang bertetangga di sebuah daftar sering kali terlalu dekat untuk dibedakan.`,
    note: 'Rekornya hanya menghitung pertarungan di promotor ini. Halaman petarung yang pernah bertarung di UFC menampilkan Elo setelah pertarungan UFC terakhirnya, jadi angka itu bisa berbeda.',
  },
  table: {
    fighter: 'Petarung',
    elo: 'Elo kami',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record: string, day: string) => `${record} di sini, pertarungan terakhir ${day}`,
  },
};
