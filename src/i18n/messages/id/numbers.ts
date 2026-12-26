import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('id-ID');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: 'UFC dalam angka: bagaimana pertarungan berakhir, dan Elo kami diuji',
    description:
      'Bagaimana pertarungan UFC berakhir di tiap divisi dan tiap tahun, dan seberapa sering petarung yang diunggulkan Elo kami benar-benar menang.',
  },
  title: 'UFC dalam angka',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights: number, since: string | null) =>
    `Bagaimana pertarungan berakhir, dan seberapa sering petarung yang diunggulkan Elo kami benar-benar menang.${since ? ` Dari ${count(fights)} pertarungan sejak ${since}.` : ''}`,
  empty: 'Angka-angkanya muncul di sini setelah impor pertarungan yang pertama.',
  count,
  /** `part` goes from 0 to 1. With the decimal comma Indonesian uses: "64,2%". */
  percent: (part: number) => `${(100 * part).toFixed(1).replace('.', ',')}%`,
  elo: {
    title: 'Apakah Elo kami benar?',
    text: 'Sebelum tiap pertarungan, Elo kami memberi angka yang lebih tinggi sebuah peluang menang. Kalau katanya 60%, petarung itu seharusnya menang sekitar 6 dari 10 pertarungan. Inilah yang terjadi.',
    /** `share` is a percentage already written out: "64,2%". */
    favored: (share: string, fights: number) =>
      `Petarung yang diunggulkannya memenangi ${share} dari ${count(fights)} pertarungan.`,
    /** Column headers. */
    columns: {
      chance: 'Peluang yang diberikan',
      fights: 'Pertarungan',
      said: 'Katanya',
      won: 'Unggulan menang',
    },
    /** A range of chances, in percent. */
    band: (from: number, to: number) =>
      to === 100 ? `${from}% atau lebih` : `${from}% sampai ${to}%`,
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights: number) =>
      `Hanya pertarungan yang ada pemenangnya dan kedua petarungnya sudah punya lebih dari ${nights} malam yang dinilai: sebelum itu, sebuah angka tidak banyak bicara. Tiap peluang hanya memakai apa yang sudah terjadi sampai malam itu. Dengan sedikit pertarungan di satu baris, selisih beberapa poin hanyalah kebetulan. Ini mengatakan siapa yang diunggulkan Elo kami, bukan siapa yang akan menang, dan ini bukan saran taruhan. <link>Cara kerja Elo kami</link>`,
  },
  divisions: {
    title: 'Bagaimana pertarungan berakhir di tiap divisi',
    text: 'Di antara pria, makin berat divisinya, makin banyak pertarungan yang berakhir dengan KO. Juri berarti keputusan juri atau imbang. Sisanya yang sedikit berakhir dengan diskualifikasi.',
    /** Column header. */
    name: 'Divisi',
  },
  years: {
    title: 'Bagaimana pertarungan berakhir, tahun demi tahun',
    text: 'Tahun-tahun awal punya sedikit pertarungan dan awalnya tanpa juri, jadi angkanya naik turun.',
    /** Column header. */
    name: 'Tahun',
  },
};
