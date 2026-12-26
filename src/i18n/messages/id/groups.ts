import type { Messages } from '..';

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Tiap petarung di ${top} besar kami di sebuah divisi mendapat poin: ${first} untuk No. 1, ${second} untuk No. 2, turun sampai 1 untuk No. ${top}.`;

const through = (day: string | null) => (day ? ` Pertarungan sampai ${day}.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `, dengan ${names.join(', ')}${more ? ', dan lainnya' : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: 'Semua peringkat',
  empty: {
    title: 'Tabelnya segera hadir',
    text: 'Tabel ini muncul di sini setelah pembaruan rating pertama.',
  },
  today: 'Hari ini',
  /** After the number of a row. Must stay short. */
  points: 'poin',
  /** A few names in a row. */
  names: (names: readonly string[]) => names.join(', '),
  countries: {
    meta: {
      title: 'Peringkat UFC per negara: hari ini dan sepanjang masa',
      description:
        'Negara mana yang punya petarung UFC terbaik? Semua negara diurutkan menurut Elo kami, hari ini dan sepanjang sejarah UFC.',
    },
    title: 'Peringkat per negara',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `Negara mana yang punya petarung UFC terbaik, hari ini dan sepanjang sejarah. Buka satu negara untuk melihat para petarungnya.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count: number, top: number, name: string, rank: number, division: string) =>
      `${count} di ${top} besar. Terbaik: ${name}, No. ${rank} di ${division}`,
    ever: {
      title: 'Sepanjang masa',
      text: (men: number, women: number) =>
        `Berapa banyak dari ${men} pria dan ${women} wanita terbaik dalam sejarah UFC yang dimiliki tiap negara, menurut Elo tertinggi yang mereka capai.`,
      /** After the number of a row. Must stay short. */
      unit: 'dari yang terbaik',
    },
    note: 'Inggris, Skotlandia, Wales, dan Irlandia Utara dihitung sebagai Britania Raya, karena data kami tidak selalu membedakannya. Negaranya adalah negara tempat tiap petarung tercatat saat ini.',
    all: 'Semua negara',
  },
  country: {
    metaTitle: (country: string) => `${country}: petarung UFC terbaik, hari ini dan sepanjang masa`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country: string, names: readonly string[], more: boolean) =>
      `Para petarung UFC dari ${country} menurut Elo kami, hari ini dan sepanjang sejarah${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'Tim MMA diurutkan menurut petarung UFC mereka',
      description:
        'Sasana mana yang punya petarung UFC terbaik saat ini? Semua tim diurutkan menurut Elo kami, dengan satu halaman untuk tiap tim.',
    },
    title: 'Peringkat per tim',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `Sasana mana yang punya petarung UFC terbaik saat ini. Buka satu tim untuk melihat siapa yang berlatih di sana.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top: number, first: number, second: number, least: number) =>
      `${earns(top, first, second)} Sebuah tim butuh setidaknya ${least} petarung seperti itu untuk masuk di sini.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count: number, top: number, names: readonly string[], more: number) =>
      `${count} di ${top} besar: ${names.join(', ')}${more > 0 ? `, dan ${more} lainnya` : ''}`,
    noAllTime:
      'Tidak ada tabel sepanjang masa: untuk banyak pertarungan lama kami tidak tahu di mana petarungnya berlatih, jadi tidak akan adil. Buka satu tim untuk melihat rekornya di pertarungan yang kami ketahui.',
    all: 'Semua tim dengan tiga petarung atau lebih',
  },
  team: {
    metaTitle: (team: string) => `${team}: rekor UFC, petarung, dan pertarungan`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team: string, names: readonly string[], more: boolean) =>
      `Kiprah ${team} di UFC: kemenangan, kekalahan, pertarungan, dan petarung menurut Elo kami${withNames(names, more)}.`,
  },
};
