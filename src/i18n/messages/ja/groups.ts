import type { Messages } from '..';

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `当サイトの階級別トップ${top}に入った選手にポイントがつきます。1位は${first}、2位は${second}と下がっていき、${top}位は1ポイントです。`;

const through = (day: string | null) => (day ? `${day}までの試合を反映しています。` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `${names.join('、')}${more ? 'ほか' : ''}。` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: '全ランキング',
  empty: {
    title: '表は準備中です',
    text: '最初のレーティング更新のあと、ここに表示されます。',
  },
  today: '現在',
  /** After the number of a row. Must stay short. */
  points: 'ポイント',
  /** A few names in a row. */
  names: (names: readonly string[]) => names.join('、'),
  countries: {
    meta: {
      title: 'UFC国別ランキング：現在と歴代',
      description:
        'UFCで一番強い選手がそろっている国はどこか。当サイトのEloで全ての国を、現在とUFCの歴史の両方でランクづけしています。',
    },
    title: '国別ランキング',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `UFCで一番強い選手がそろっている国はどこか。現在と歴代の両方で見られます。国を開くと、その国の選手を見られます。${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count: number, top: number, name: string, rank: number, division: string) =>
      `トップ${top}に${count}人。最上位：${name}、${division}${rank}位`,
    ever: {
      title: '歴代',
      text: (men: number, women: number) =>
        `到達した最高Eloで選んだUFC史上の男子ベスト${men}と女子ベスト${women}のうち、各国に何人いるかです。`,
      /** After the number of a row. Must stay short. */
      unit: '人',
    },
    note: 'イングランド、スコットランド、ウェールズ、北アイルランドはイギリスとして数えます。当サイトのデータでは区別できないことがあるためです。国は、各選手が現在登録されている国です。',
    all: 'すべての国',
  },
  country: {
    metaTitle: (country: string) => `${country}：UFCのトップ選手、現在と歴代`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country: string, names: readonly string[], more: boolean) =>
      `${country}のUFC選手を当サイトのElo順に、現在と歴代で。${withNames(names, more)}`,
  },
  teams: {
    meta: {
      title: 'UFC選手で見るMMAチームランキング',
      description:
        '今、UFCで一番強い選手がそろっているジムはどこか。当サイトのEloで全チームをランクづけし、チームごとのページも用意しています。',
    },
    title: 'チーム別ランキング',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `今、UFCで一番強い選手がそろっているジムはどこか。チームを開くと、そこで練習している選手を見られます。${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top: number, first: number, second: number, least: number) =>
      `${earns(top, first, second)}表に載るには、そうした選手が${least}人以上必要です。`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count: number, top: number, names: readonly string[], more: number) =>
      `トップ${top}に${count}人：${names.join('、')}${more > 0 ? `、ほか${more}人` : ''}`,
    noAllTime:
      '歴代の表はありません。昔の試合の多くは選手がどこで練習していたかわからず、公平にならないためです。チームを開くと、わかっている試合での戦績を見られます。',
    all: '選手が3人以上いる全チーム',
  },
  team: {
    metaTitle: (team: string) => `${team}：UFCでの戦績、選手、試合`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team: string, names: readonly string[], more: boolean) =>
      `${team}のUFCでの成績：勝ち、負け、試合、当サイトのElo順の選手。${withNames(names, more)}`,
  },
};
