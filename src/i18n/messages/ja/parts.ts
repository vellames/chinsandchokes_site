import type { Messages } from '..';

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName: string) => `${siteName} — ホーム`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: '動画',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name: string) => `${name}のイラスト`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: '勝', label: '勝ち' },
    loss: { letter: '負', label: '負け' },
    draw: { letter: '分', label: '引き分け' },
    no_contest: { letter: 'NC', label: 'ノーコンテスト' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count: number) => `直近${count}戦`,
    /** The same list for a screen reader. */
    label: (count: number) => `直近${count}試合、新しい順`,
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent: string) => `${opponent}に勝ち`,
      loss: (opponent: string) => `${opponent}に負け`,
      draw: (opponent: string) => `${opponent}と引き分け`,
      no_contest: (opponent: string) => `${opponent}戦はノーコンテスト`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes: number) => `${minutes}分で読めます`,
  },
  pagination: {
    label: 'ページ送り',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: '新しい記事',
    older: '古い記事',
    pageOf: (page: number, pageCount: number) => `${page} / ${pageCount}ページ`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'このページの内容',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: '選手を検索',
    submit: '検索',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: '読み込み中',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name: string) => `当サイトのEloによる${name}の勝利確率`,
    chanceValue: (percent: number) => `${percent}%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'この結果の重み',
    weightValue: (weight: number) => `100点中${weight}点`,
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
    dashed: '点線：当サイトのEloに数える試合が2年を超えてなかった期間です。',
  },
  fightTeams: {
    unknown: '当時の所属チームはわかりません',
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams: readonly { name: string; move: 'joined' | 'left' | null }[]) =>
      `当時の練習拠点：${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? `（この年に${move === 'joined' ? '加入' : '離脱'}）` : ''}`,
        )
        .join('、')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: () => 'イラストは写真をもとにAIで作成しました。',
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division: string, from: number, to: number, titles: boolean) =>
      `${division}、${from}〜${to}年：各年の当サイトの1位と時代の印${
        titles ? '。同じ選手が直近のタイトルマッチの勝者でもあったかどうかも示します' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years: number) => `時代：${years}年以上連続で当サイトの1位`,
      other: '1年または2年、当サイトの1位',
      sameTitle: '同じ選手が直近のタイトルマッチの勝者',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: '別の選手が勝者',
      noTitle: 'タイトルマッチはまだなし',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: '最新',
    sections: 'ニュースのセクション',
    stories: '記事',
    empty: {
      title: 'まだ何もありません',
      text: '新しい記事は、公開されしだいここに載ります。',
    },
  },
};
