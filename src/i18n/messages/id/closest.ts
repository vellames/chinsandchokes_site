import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('id-ID');

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'Pertarungan UFC paling ketat yang pernah dinilai juri',
    description:
      'Keputusan juri yang membelah para juri di ronde terbanyak, lengkap dengan siapa yang dimenangkan tiap juri, ronde demi ronde.',
  },
  title: 'Pertarungan paling ketat yang pernah dinilai juri',
  /** `alike` fights had `split` of their `rounds` rounds split. `split` equals `rounds` when it was all of them. */
  intro: (alike: number, split: number, rounds: number) => {
    const which = split === rounds ? `semua dari ${rounds} ronde` : `${split} dari ${rounds} ronde`;
    return alike === 1
      ? `Hanya satu pertarungan di data kami yang membelah para juri di ${which}.`
      : `${alike} pertarungan di data kami membelah para juri di ${which}. Inilah yang membuat juri AI kami paling tidak yakin.`;
  },
  empty: 'Pertarungan paling ketat muncul di sini setelah impor pertama.',
  /** `result` is a phrase from the domain with no period: "Cannonier, split decision". */
  where: (result: string, event: string, day: string) => `${result}. ${event}, ${day}.`,
  /** The name of the table of the rounds, for screen readers. */
  rounds: 'Siapa yang memenangi tiap ronde',
  roundByRound: 'Lihat ronde demi ronde',
  list: {
    rest: 'Sisa daftarnya',
    titles: 'Perebutan gelar paling ketat',
    /** `name` is a division or a year. */
    of: (name: string) => `Paling ketat: ${name}`,
    /** The label of the row of chips, for screen readers. */
    filter: 'Pertarungan yang mana',
    all: 'Semua pertarungan',
    titleFights: 'Perebutan gelar',
    byDivision: 'Per divisi',
    byYear: 'Per tahun',
    split: (split: number, rounds: number) => `${split} dari ${rounds}`,
    /** Under the number above. */
    splitNote: 'ronde membelah para juri',
    sure: (percent: number) => `${percent}%`,
    /** Under the number above. */
    sureNote: 'seberapa yakin juri AI kami',
    none: 'Tidak ada pertarungan seperti itu yang semua kartunya ada di data kami.',
  },
  note: (total: number) =>
    `Dari ${number(total)} keputusan juri yang punya skor per ronde dari setiap juri dan dari juri AI kami. Diurutkan menurut jumlah ronde tempat para juri memilih pemenang berbeda, lalu menurut seberapa tidak yakin juri AI kami. Ketat bukan berarti salah.`,
};
