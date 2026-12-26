import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'Rekor UFC menurut Elo: angka terbaik dan kejutan terbesar',
    description:
      'Elo tertinggi yang pernah dicapai petarung UFC mana pun, dan kemenangan yang paling tidak diduga Elo kami.',
  },
  title: 'Rekor menurut Elo',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'Angka terbaik yang pernah dicapai petarung UFC mana pun, dan kemenangan yang paling tidak diduga Elo kami. <link>Cara kerja Elo kami</link>',
  empty: 'Rekor-rekornya muncul di sini setelah pembaruan rating pertama.',
  upsets: {
    title: 'Kejutan terbesar',
    text: 'Peluangnya adalah yang diberikan Elo kami kepada sang pemenang tepat sebelum pertarungan. Keduanya sudah menjalani setidaknya tiga malam yang dinilai.',
    beat: (winner: string, loser: string) => `${winner} mengalahkan ${loser}`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
    percent: (value: number) => `${value}%`,
    /** Under the percentage. Must stay short. */
    chance: 'peluang',
  },
  peaks: {
    title: 'Elo tertinggi yang pernah dicapai',
    text: 'Angka terbaik tiap petarung tepat setelah sebuah pertarungan, hanya memakai apa yang sudah terjadi sampai malam itu.',
    after: (event: string, day: string) => `Setelah ${event}, ${day}`,
  },
  years: {
    title: 'Elo terbaik tiap tahun',
    text: 'Di antara semua yang bertarung tahun itu, angka tertinggi setelah pertarungan terakhir tahun itu.',
  },
};
