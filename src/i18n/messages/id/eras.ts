import type { Messages } from '..';

const points = (n: number) => `${n} poin`;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: 'Era UFC menurut Elo: siapa yang menguasai tiap divisi, tahun demi tahun',
    description:
      'No. 1 Elo kami di akhir setiap tahun, di samping siapa pemenang perebutan gelar terakhir. Lihat siapa yang paling lama bertahan di puncak tiap divisi UFC.',
  },
  kicker: 'Era · No. 1 Elo kami, tahun demi tahun',
  title: 'Siapa yang menguasai tiap divisi?',
  legend: {
    no1: {
      term: 'No. 1 kami',
      text: 'Elo tertinggi di divisi pada akhir tahun, di antara mereka yang bertarung dalam 18 bulan sebelumnya.',
    },
    era: {
      term: 'Sebuah era',
      text: (years: number) =>
        `No. 1 yang sama selama ${years} tahun berturut-turut atau lebih. Hijau limau di lini masa.`,
    },
    none: {
      term: 'Tanpa era',
      text: (years: number) =>
        `Tahun-tahun ketika posisi No. 1 berpindah tangan sebelum ada yang memegangnya selama ${years} tahun. Abu-abu di lini masa.`,
    },
  },
  empty: 'Era-era muncul di sini setelah pembaruan rating pertama.',
  men: 'Pria',
  women: 'Wanita',
  /** Column headers of the list of divisions. */
  columns: { division: 'Divisi', now: 'No. 1 kami sekarang', longest: 'Era terpanjang' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year: number) => `Tahun terakhir dengan pertarungan: ${year}`,
    fresh: (year: number) => `Baru pada ${year}`,
    streak: (years: number, since: number) => `${years} tahun berturut-turut, sejak ${since}`,
  },
  longest: (years: number, from: number, to: number) => `${years} tahun, ${from} sampai ${to}`,
  noEra: {
    title: 'Belum ada era',
    text: (years: number) => `Belum ada yang memegangnya selama ${years} tahun`,
  },
  note: 'Lini masa dimulai pada tahun pertama divisi itu punya pertarungan di data kami. Pilih satu divisi untuk melihat tiap tahun, Elo sang No. 1, dan siapa pemenang perebutan gelar terakhir.',
  division: {
    /** `division` is the weight class: "Lightweight". */
    metaTitle: (division: string) => `Era ${division} UFC: No. 1 Elo kami tahun demi tahun`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 years in a row, 2018 to 2020"). */
    metaDescription: (division: string, longest: { name: string; reign: string } | null) =>
      `Siapa yang memimpin ${division.toLowerCase()} di akhir setiap tahun, di samping siapa pemenang perebutan gelar terakhir.${longest ? ` ${longest.name} paling lama bertahan di puncak: ${longest.reign}.` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division: string) => `<eras>Era</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: 'Divisi',
    title: (division: string) => `Siapa yang menguasai ${division.toLowerCase()}?`,
    /** The label of the list of eras, for screen readers. */
    eras: 'Era-eranya',
    /** The years of an era. Must stay short. */
    span: (from: number, to: number) => `${from} sampai ${to}`,
    asNo1: (years: number) => `${years} tahun sebagai No. 1 kami`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo: number, lead: number | null) =>
      `Elo akhir tahun terbaik ${elo}${lead === null ? '' : ` · selisih terlebar ${points(lead)}`}`,
    line: {
      title: 'Seluruh ceritanya dalam satu garis',
      text: 'Satu kotak per tahun. Baris atas adalah No. 1 kami. Baris bawah menunjukkan apakah petarung yang sama juga pemenang perebutan gelar terakhir di divisi itu.',
    },
    reigns: {
      title: 'Semua No. 1, dari yang terbaru',
      text: 'Satu baris per petarung, bukan satu per tahun. Buka sebuah baris untuk melihat tiap tahunnya.',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed: number, compared: number) => `${agreed} dari ${compared}`,
        text: 'tahun dengan perebutan gelar yang tercatat ketika No. 1 kami juga pemenang perebutan gelar terakhir.',
      },
      lead: {
        figure: points,
        text: (first: string, second: string, year: number) =>
          `selisih terlebar atas No. 2 kami: ${first} atas ${second}, ${year}.`,
      },
      names: {
        figure: (fighters: number) => `${fighters} petarung`,
        text: (year: number | undefined) =>
          `pernah menutup tahun sebagai No. 1 kami sejak ${year ?? ''}.`,
      },
    },
    notes: {
      no1: '<strong>No. 1 kami.</strong> Elo tertinggi tepat setelah pertarungan terakhir tiap petarung, di antara mereka yang pertarungan terakhirnya di divisi ini dan tidak lebih dari 18 bulan sebelum akhir tahun. Pemenang perebutan gelar terbaru di divisi ini tetap dihitung di dalamnya, bahkan setelah bertarung di divisi lain.',
      /** `<link>` goes to the page that explains our Elo. */
      title:
        '<strong>Perebutan gelar terakhir.</strong> Siapa pun yang memenangi perebutan gelar terbaru di divisi ini, termasuk gelar interim. Kami tidak mencatat sabuk yang dilepas atau dicabut, jadi nama itu bisa saja milik petarung yang sudah pindah. <link>Cara kerja Elo kami</link>',
    },
  },
};
