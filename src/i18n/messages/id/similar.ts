import type { Messages } from '..';

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name: string) => `Siapa yang bertarung seperti ${name}?`,
    description: (name: string, other: string) =>
      `${other} adalah yang paling dekat dengan ${name}, dari semua yang kami bandingkan: waktu pertarungan bawah, kontrol, serangan, dan takedown berdampingan.`,
  },
  kicker: (name: string) => `Siapa yang bertarung seperti ${name}?`,
  title: {
    star: (name: string) => `${name} adalah bintang yang paling dekat`,
    /** When nobody with an Elo of 2200 can be compared. */
    anyone: (name: string) => `${name} yang paling dekat`,
  },
  /** Two lines of a small block: this one, then "99.3%". */
  closerThan: 'Lebih dekat daripada',
  /** `share` is written out ("99.3%"). */
  men: (other: string, name: string, share: string) =>
    `Gaya ${other} lebih dekat dengan gaya ${name} daripada ${share} pria yang kami bandingkan.`,
  women: (other: string, name: string, share: string) =>
    `Gaya ${other} lebih dekat dengan gaya ${name} daripada ${share} wanita yang kami bandingkan.`,
  notQuality: 'Ini soal cara mereka bertarung, bukan seberapa bagus mereka.',
  percent: (share: number | string) => `${share}%`,
  habits: {
    title: 'Tujuh kebiasaan, berdampingan',
    intro:
      'Tiap garis membentang dari yang terendah sampai yang tertinggi di antara semua yang kami bandingkan.',
    biggest: 'Perbedaan terbesar',
    /** Read aloud in place of the line. */
    both: (a: string, one: string, b: string, other: string) => `${a}: ${one}. ${b}: ${other}.`,
  },
  habit: {
    ground: 'Waktu pertarungan bawah',
    control: 'Waktu kontrol',
    taken: 'Serangan yang diterima',
    takedowns: 'Percobaan takedown',
    submissions: 'Percobaan submission',
    head: 'Porsi serangan ke kepala',
    landed: 'Serangan yang masuk',
  },
  list: {
    stars: 'Yang paling dekat berikutnya',
    everyone: 'Yang paling dekat dari semuanya',
    /** The two lists. */
    label: 'Dibandingkan dengan siapa',
    elo: (elo: number) => `Elo ${elo} atau lebih`,
    all: 'Semua',
    none: 'Tidak ada petarung lain dengan Elo setinggi ini untuk dibandingkan. Coba daftar yang berisi semua petarung.',
  },
  /** Under a name in the list: what sets that fighter apart the most. */
  more: {
    distance: 'Lebih lama di jarak jauh',
    clinch: 'Lebih lama di clinch',
    ground: 'Lebih lama di pertarungan bawah',
    head: 'Lebih banyak serangan ke kepala',
    body: 'Lebih banyak serangan ke badan',
    leg: 'Lebih banyak serangan ke kaki',
    control: 'Lebih lama memegang kontrol',
    controlled: 'Lebih lama dikontrol lawan',
    landed: 'Mendaratkan lebih banyak serangan',
    taken: 'Menerima lebih banyak serangan',
    takedowns: 'Lebih banyak percobaan takedown',
    submissions: 'Lebih banyak percobaan submission',
    knockdowns: 'Lebih banyak knockdown',
  },
  less: {
    distance: 'Lebih sebentar di jarak jauh',
    clinch: 'Lebih sebentar di clinch',
    ground: 'Lebih sebentar di pertarungan bawah',
    head: 'Lebih sedikit serangan ke kepala',
    body: 'Lebih sedikit serangan ke badan',
    leg: 'Lebih sedikit serangan ke kaki',
    control: 'Lebih sebentar memegang kontrol',
    controlled: 'Lebih sebentar dikontrol lawan',
    landed: 'Mendaratkan lebih sedikit serangan',
    taken: 'Menerima lebih sedikit serangan',
    takedowns: 'Lebih sedikit percobaan takedown',
    submissions: 'Lebih sedikit percobaan submission',
    knockdowns: 'Lebih sedikit knockdown',
  },
  about: {
    title: (name: string) => `Bagaimana dengan ${name}?`,
    text: (name: string, share: string) =>
      `Lebih dekat daripada ${share}. Di sinilah ${name} paling berbeda:`,
  },
  note: 'Dari ronde-ronde pertarungan di situs ini yang posisinya dicatat waktunya, untuk semua petarung dengan enam pertarungan dan 40 menit atau lebih. Serangan, takedown, dan submission dihitung per 15 menit.',
};
