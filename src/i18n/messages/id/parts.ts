import type { Messages } from '..';

const MOVES = { joined: 'bergabung tahun itu', left: 'keluar tahun itu' } as const;

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName: string) => `${siteName} — beranda`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: 'Video',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name: string) => `Gambar ${name}`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: 'M', label: 'Menang' },
    loss: { letter: 'K', label: 'Kalah' },
    draw: { letter: 'I', label: 'Imbang' },
    no_contest: { letter: 'NC', label: 'No contest' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count: number) => `${count} terakhir`,
    /** The same list for a screen reader. */
    label: (count: number) => `${count} pertarungan terakhir, dari yang terbaru`,
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent: string) => `Menang atas ${opponent}`,
      loss: (opponent: string) => `Kalah dari ${opponent}`,
      draw: (opponent: string) => `Imbang dengan ${opponent}`,
      no_contest: (opponent: string) => `No contest dengan ${opponent}`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes: number) => `${minutes} menit baca`,
  },
  pagination: {
    label: 'Navigasi halaman',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: 'Lebih baru',
    older: 'Lebih lama',
    pageOf: (page: number, pageCount: number) => `Halaman ${page} dari ${pageCount}`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'Di halaman ini',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: 'Cari petarung',
    submit: 'Cari',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: 'Memuat',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name: string) => `Peluang ${name}, menurut Elo kami`,
    chanceValue: (percent: number) => `${percent}%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'Seberapa besar hasil ini dihitung',
    weightValue: (weight: number) => `${weight} dari 100`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before: number, after: number) =>
      `<before>${before}</before><word> menjadi </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: 'Putus-putus: lebih dari dua tahun tanpa pertarungan yang dihitung di Elo kami.',
  },
  fightTeams: {
    unknown: 'Kami tidak tahu timnya saat itu',
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams: readonly { name: string; move: 'joined' | 'left' | null }[]) =>
      `Berlatih di ${teams
        .map(
          ({ name, move }, i) => `<team${i}>${name}</team${i}>${move ? ` (${MOVES[move]})` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count: number): string =>
      count === 1
        ? 'Gambar dibuat dengan AI dari sebuah foto.'
        : 'Gambar dibuat dengan AI dari foto-foto.',
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division: string, from: number, to: number, titles: boolean) =>
      `${division}, ${from} sampai ${to}: No. 1 kami tiap tahun, dengan era-eranya ditandai${
        titles ? ', dan apakah petarung yang sama juga pemenang perebutan gelar terakhir' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years: number) =>
        `Sebuah era: No. 1 kami selama ${years} tahun berturut-turut atau lebih`,
      other: 'No. 1 kami selama 1 atau 2 tahun',
      sameTitle: 'Petarung yang sama juga pemenang perebutan gelar terakhir',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: 'Pemenangnya petarung lain',
      noTitle: 'Belum ada perebutan gelar',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: 'Terbaru',
    sections: 'Rubrik berita',
    stories: 'Artikel',
    empty: {
      title: 'Belum ada apa-apa di sini',
      text: 'Artikel baru muncul di sini begitu diterbitkan.',
    },
  },
};
