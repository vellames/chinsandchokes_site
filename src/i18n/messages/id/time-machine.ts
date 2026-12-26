import type { Messages } from '..';

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'Mesin waktu peringkat UFC: hari apa pun sejak 1993',
    description:
      'Pilih satu hari dan satu divisi: siapa yang ada di puncak Elo kami, hanya dengan hasil sampai hari itu, dan di mana mereka sekarang.',
  },
  empty: 'Mesin waktu mulai berjalan setelah impor pertama.',
  kicker: (division: string) => `Mesin waktu · ${division}`,
  /** `day` is written out: "9 Juli 2020". */
  title: (day: string) => `Peringkat pada ${day}`,
  lead: (first: string, points: number, second: string) =>
    points === 0
      ? `${first} dan ${second} punya Elo yang sama di puncak.`
      : `${first} adalah No. 1, unggul ${points} poin dari ${second}.`,
  alone: (first: string) => `${first} satu-satunya yang ada di daftar.`,
  /** `names` is a ready list: "Gaethje, Oliveira, dan Makhachev". */
  future: (names: string, count: number) =>
    count === 1
      ? `Di belakangnya ada ${names}, calon No. 1 di kemudian hari.`
      : `Di belakangnya ada ${names}, para calon No. 1 di kemudian hari.`,
  /** The day asked is outside the ones we have. */
  moved: (first: string, last: string) =>
    `Pertarungan kami terentang dari ${first} sampai ${last}. Ini hari terdekat yang kami punya.`,
  bar: {
    title: 'No. 1 kami pada tanggal ini, tahun demi tahun',
    run: (name: string, from: number, to: number) =>
      from === to ? `${name}, ${from}` : `${name}, ${from} sampai ${to}`,
  },
  days: {
    /** The label of the links and the form, for screen readers. */
    label: 'Pilih satu hari',
    before: 'Sebulan sebelumnya',
    after: 'Sebulan sesudahnya',
    any: 'Hari ulang tahunmu, atau hari apa pun',
    go: 'Buka',
  },
  divisions: 'Divisi',
  list: {
    title: (division: string) => `${division}, hari itu`,
    columns: 'Elo hari itu, lalu peringkat hari ini',
    none: 'Tidak ada yang bertarung di kelas ini dalam 18 bulan sebelum hari itu.',
    rank: (rank: number) => `No. ${rank}`,
    /** How many places since that day; 0 is the same place. */
    moved: (places: number) =>
      places === 0 ? 'Posisi sama' : places > 0 ? `Naik ${places}` : `Turun ${-places}`,
    retired: 'Pensiun',
    unranked: 'Tanpa peringkat',
    lastFought: (month: string) => `Terakhir bertarung ${month}`,
  },
  note: (ranked: number) =>
    `Kolom terakhir adalah posisi tiap petarung di peringkat kami hari ini. Daftar ini menghitung siapa yang bertarung dalam 18 bulan sebelum hari itu, hanya memakai hasil yang sudah diketahui saat itu: ${ranked} petarung di kelas ini.`,
};
