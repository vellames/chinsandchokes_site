import type { Messages } from '..';

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since: string | undefined) =>
      since ? `${since}年以降のUFCの試合をラウンドごとに` : 'UFCの試合をラウンドごとに',
    description: (since: string | undefined) =>
      `${since ? `${since}年以降の` : ''}UFC全試合の結果、公式スコアカード、当サイトのAIジャッジ。試合を決めたラウンドを探せます。`,
  },
  title: (since: string) => `${since}年以降のUFC全試合をラウンドごとに`,
  intro: '公式スコアカードと当サイトのAIジャッジを並べて見て、試合を決めたラウンドを探せます。',
  empty: {
    title: '試合の分析は準備中です',
    text: '最初のカードがまもなくここに載ります。',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner: number, decisions: number) =>
      `${decisions.toLocaleString('ja')}試合中${sameWinner.toLocaleString('ja')}試合`,
    text: '判定決着のうち、当サイトのAIジャッジが公式ジャッジと同じ勝者を選んだ試合の数です。',
    /** `day` is the day of the latest event. */
    note: (day: string) =>
      `${day}までのUFCの大会が対象です。AIジャッジを作った時点で、このスコアカードの大半はすでに学習に使っていました。`,
  },
  disagreements: {
    title: '勝者が食い違った試合',
    /** `<b>` wraps the result from the domain: "Strickland, split decision". */
    official: (result: string) => `公式：<b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card: string | null) => `当サイトのAIジャッジ：<b>${card ?? ''}</b>`,
  },
  eventDay: (event: string, day: string) => `${event}、${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: '試合を探す',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total: number, name: string | null) =>
      `${name ? `「${name}」の検索結果：` : ''}${total.toLocaleString('ja')}試合`,
    search: '選手を検索',
    submit: '検索',
    filter: '試合を絞り込む',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: '全試合',
      decisions: '判定決着',
      finishes: 'フィニッシュ',
      disagreed: 'AIジャッジと食い違い',
    },
    /** `<link>` starts the search over. */
    none: (since: string) =>
      `${since}年以降のUFCの試合に、当てはまるものがありません。つづりを確かめるか、<link>最初からやり直して</link>ください。`,
  },
  events: {
    title: (year: string) => `${year}年の大会`,
    earlier: '以前の年',
  },
  year: {
    meta: {
      title: (year: string) => `${year}年のUFCの大会：結果とスコアカード`,
      description: (events: number, year: string) =>
        `当サイトが扱う${year}年のUFC、Contender Series、Road to UFCの全${events}大会。結果、公式スコアカード、当サイトのAIジャッジつきです。`,
    },
    /** The link back to `/fights`. */
    back: '全試合',
    title: (year: string) => `${year}年の大会`,
    other: 'ほかの年',
  },
  event: {
    meta: {
      title: (event: string) => `${event}のスコアカード、ラウンドごとに`,
      description: (fightCount: number, event: string, day: string) =>
        `${event}（${day}）の全${fightCount}試合：結果、公式スコアカード、当サイトのAIジャッジ。`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day: string, place: string) =>
      `<link>全試合</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland and Yan vs. O'Malley". */
    disagreed: (matchups: string) =>
      `${matchups}で、当サイトのAIジャッジは別の選手を勝者としました。`,
  },
};
