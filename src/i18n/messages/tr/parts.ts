import type { Messages } from '..';

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName: string) => `${siteName} — ana sayfa`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: 'Video',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name: string) => `${name} çizimi`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: 'G', label: 'Galibiyet' },
    loss: { letter: 'M', label: 'Mağlubiyet' },
    draw: { letter: 'B', label: 'Beraberlik' },
    no_contest: { letter: 'NC', label: 'Sonuçsuz' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count: number) => `Son ${count}`,
    /** The same list for a screen reader. */
    label: (count: number) => `Son ${count} dövüş, yeniden eskiye`,
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent: string) => `${opponent} karşısında galibiyet`,
      loss: (opponent: string) => `${opponent} karşısında mağlubiyet`,
      draw: (opponent: string) => `${opponent} ile beraberlik`,
      no_contest: (opponent: string) => `${opponent} ile sonuçsuz`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes: number) => `${minutes} dk okuma`,
  },
  pagination: {
    label: 'Sayfalama',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: 'Daha yeni',
    older: 'Daha eski',
    pageOf: (page: number, pageCount: number) => `Sayfa ${page} / ${pageCount}`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'Bu sayfada',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: 'Dövüşçü bul',
    submit: 'Ara',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: 'Yükleniyor',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name: string) => `Elo'muza göre şans: ${name}`,
    chanceValue: (percent: number) => `%${percent}`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'Sonucun ağırlığı',
    weightValue: (weight: number) => `100 üzerinden ${weight}`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before: number, after: number) =>
      `<before>${before}</before><word> → </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: "Kesik çizgi: Elo'muz için sayılan bir dövüş olmadan geçen iki yıldan uzun süre.",
  },
  fightTeams: {
    unknown: 'O dönemdeki takımı bilmiyoruz',
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams: readonly { name: string; move: 'joined' | 'left' | null }[]) =>
      `Çalıştığı yer: ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? ` (o yıl ${move === 'joined' ? 'katıldı' : 'ayrıldı'})` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count: number): string =>
      count === 1
        ? 'Bir fotoğraftan yapay zekâ ile yapılmış çizim.'
        : 'Fotoğraflardan yapay zekâ ile yapılmış çizimler.',
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division: string, from: number, to: number, titles: boolean) =>
      `${division}, ${from}–${to}: her yılın 1 numarası, dönemler işaretli${
        titles ? '; aynı dövüşçünün son kemer maçını kazanmış olup olmadığıyla birlikte' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years: number) => `Bir dönem: üst üste ${years} yıl ya da daha uzun süre 1 numaramız`,
      other: '1 ya da 2 yıl 1 numaramız',
      sameTitle: 'Son kemer maçını da aynı dövüşçü kazanmıştı',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: 'Başka biri kazanmıştı',
      noTitle: 'Henüz kemer maçı yok',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: 'En yeniler',
    sections: 'Haber bölümleri',
    stories: 'Haberler',
    empty: {
      title: 'Burada henüz bir şey yok',
      text: 'Yeni haberler yayımlanır yayımlanmaz burada olacak.',
    },
  },
};
