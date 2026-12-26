import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: '打撃から寝技まで',
  description:
    'UFCの全選手にElo、全ラウンドにAIジャッジ。そして押さえておきたい格闘技ニュースを届けます。',
  skipToContent: '本文へ移動',
  header: {
    sections: 'セクション',
    rankings: 'ランキング',
    fighters: '選手',
    compare: '比較',
    aiJudge: 'AIジャッジ',
    news: 'ニュース',
    records: '記録',
    eras: '時代',
    findFighter: '選手を検索',
  },
  footer: {
    theme: 'テーマ',
    explore: '見る',
    follow: 'フォロー',
    rss: 'RSSフィード',
    links: {
      rankings: 'Eloランキング',
      leagues: 'PFL・KSW・Oktagon・RIZINランキング',
      elo: '当サイトのEloの仕組み',
      countries: '国別ランキング',
      teams: 'チーム別ランキング',
      records: '最高Eloと最大の番狂わせ',
      numbers: '試合の決着と、当サイトのEloの答え合わせ',
      eras: '各階級を支配したのは誰か',
      fighters: '全選手',
      compare: '2人の選手を比較',
      fights: '試合をラウンドごとに',
      judge: '当サイトのAIジャッジの仕組み',
      judges: '数字で見るUFCのジャッジ',
      closest: '最も接戦だった試合',
      timeMachine: '好きな日のランキング',
      path: '2選手をつなぐ勝利の道',
      daily: '今日のファイター',
      news: 'ニュースと解説',
    },
  },
  notFound: {
    title: 'タップアウト',
    text: 'このページは存在しないか、記事が取り下げられました。',
    home: 'トップページへ戻る',
  },
};
