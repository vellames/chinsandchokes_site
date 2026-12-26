import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: 'Jalur kemenangan: dari satu petarung UFC ke petarung lain',
    description:
      'A mengalahkan B, yang mengalahkan C: rantai kemenangan terpendek antara dua petarung UFC. Matt Serra sampai ke Jon Jones dalam empat langkah.',
  },
  kicker: 'Jalur kemenangan',
  /** Before the reader picks anyone. */
  title: 'Siapa yang mengalahkan orang yang mengalahkan…',
  intro:
    'Pilih dua petarung. Kami mencari rantai kemenangan terpendek dari yang satu ke yang lain.',
  found: {
    title: (from: string, to: string, steps: number) =>
      steps === 1
        ? `${from} mengalahkan ${to}`
        : `${from} mengalahkan ${to}, dalam ${steps} langkah`,
    text: (steps: number, met: boolean) =>
      steps === 1
        ? 'Tanpa memutar: yang ini benar-benar terjadi.'
        : `Rantai ${steps} kemenangan, satu demi satu.${met ? '' : ' Keduanya tidak pernah saling bertarung di situs ini.'}`,
  },
  none: {
    title: (from: string, to: string) => `Tidak ada jalur dari ${from} ke ${to}`,
    text: 'Ikuti setiap kemenangan, lalu kemenangan semua yang dikalahkan, dan jalurnya tidak pernah sampai.',
    reverse: 'Coba arah sebaliknya',
  },
  form: { from: 'Dari', to: 'Ke', submit: 'Cari jalurnya' },
  /** Between two fighters of the chain. */
  beat: 'mengalahkan',
  where: (event: string, day: string) => `${event}, ${day}`,
  more: {
    title: 'Jalur aneh lainnya',
    pair: (from: string, to: string) => `${from} ke ${to}`,
    /** `names` is a ready list: "Santos and Martins". */
    through: (names: string) => `Lewat ${names}`,
    steps: (steps: number) => `${steps} langkah`,
    surprise: 'Beri saya kejutan',
  },
  note: 'Selalu jalur terpendek, memakai hasil resmi dari pertarungan di situs ini. Tidak semua pasangan punya jalur. Ini cuma permainan: tidak mengatakan apa-apa soal siapa yang akan menang.',
};
