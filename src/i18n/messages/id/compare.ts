import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'Bandingkan dua petarung UFC',
    description:
      'Pilih dua petarung mana saja: siapa yang diunggulkan Elo kami, angka-angkanya berdampingan, dan lawan yang sama-sama pernah mereka hadapi.',
  },
  title: 'Bandingkan dua petarung',
  intro:
    'Lihat siapa yang diunggulkan Elo kami, angka-angkanya berdampingan, dan apa yang terjadi melawan lawan yang sama.',
  same: 'Itu petarung yang sama dua kali. Pilih petarung lain untuk salah satu sisi.',
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name: string) => `“${name}” yang mana?`,
  none: (name: string) =>
    `Tidak ada petarung yang cocok dengan “${name}”. Periksa ejaannya, atau coba nama belakangnya saja.`,
  /** Under a list of choices that was cut. */
  notListed: 'Tidak ada di daftar? Ketik nama lengkapnya.',
  topTwo: 'No. 1 kami melawan No. 2 kami',
  versus: (a: string, b: string) => `${a} vs. ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a: string, b: string, favored: boolean) =>
        `${a} vs. ${b}: ${favored ? 'siapa yang diunggulkan Elo kami' : 'berdampingan'}`,
      description: (a: string, b: string) =>
        `${a} dan ${b} berdampingan: Elo, rekor, jangkauan, serangan, takedown, dan lawan yang sama-sama pernah mereka hadapi.`,
    },
    /** The text that goes with a shared link. */
    share: (a: string, b: string, favored: boolean) =>
      `${a} vs. ${b}${favored ? ': siapa yang menang?' : ', berdampingan'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'Di halaman ini',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'Perbandingan data',
      /** Also the title of the section when they met once. */
      meetings: 'Mereka sudah pernah bertemu',
      shared: 'Lawan yang sama',
      latest: 'Pertarungan terakhir',
      careers: 'Elo dari tahun ke tahun',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times: number) => `Mereka sudah bertemu ${times} kali`,
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    gaps: {
      title: 'Di mana mereka paling berbeda',
      text: 'Selisih terlebar di antara keduanya, dari angka-angka di bawah.',
    },
    shared: {
      title: (opponents: number) =>
        opponents === 1 ? 'Satu lawan yang sama' : `${opponents} lawan yang sama`,
      /** A column header: the opponent both fought. */
      against: 'Melawan',
    },
    careers: {
      title: 'Dua karier di Elo kami',
      text: 'Elo kami tepat setelah setiap pertarungan.',
      /** The name of the chart, for screen readers. */
      chart: (a: string, b: string) => `Elo ${a} dan ${b} setelah setiap pertarungan`,
    },
    chanceNote:
      'Peluang ini hanya berasal dari Elo kami: siapa mengalahkan siapa, dan dengan cara apa. Elo tidak tahu apa-apa soal gaya bertarung, cedera, usia, atau pertarungan yang diambil mendadak. Dalam uji pada pertarungan sejak 2021, unggulan yang kami beri peluang 60% sampai 70% menang 66% dari seluruh pertarungannya. Ini bukan saran taruhan.',
  },
};
