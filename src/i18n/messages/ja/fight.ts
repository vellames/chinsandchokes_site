import type { Messages } from '..';

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup: string) => `${matchup}のスコアカード、ラウンドごとに`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline: string, dek: string, event: string, day: string) =>
      `${headline}。${dek}${event}、${day}。`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event: string, division: string, isTitle: boolean, day: string) =>
    `<event>${event}</event> · ${isTitle ? `${division}タイトルマッチ` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: '今日戦ったら、どちらが有利？',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: '一目で',
    scorecards: 'スコアカード',
    elo: 'Eloポイント',
  },
  /** A chip and the title of its section. */
  roundByRound: 'ラウンドごとに',
  /** A chip and the title of its section. */
  keepExploring: 'もっと見る',
  strip: {
    title: '試合を一目で',
    text: 'バーは、当サイトのAIジャッジがそのラウンドを付けた選手の側に伸びます。長いほど確信度が高かったという意味です。',
  },
  scorecards: {
    title: 'スコアカード',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: '決着時点のスコアカード',
  },
  wholeFight: '試合全体',
  lesson: '次に見るときのポイント',
  stories: '2人が登場する記事',
  more: (event: string) => `${event}のほかの試合`,
  fullCard: '全カードを見る',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: '今日戦ったら',
      note: '当サイトのEloがどちらを有利と見るか、そして並べた数字。',
    },
    /** Under the name of each fighter. */
    fighter: 'Eloの推移、全試合、スタッツ。',
    ranking: {
      title: (division: string) => `${division}ランキング`,
      note: (fighters: number) => `全${fighters}選手を当サイトのElo順に。`,
    },
    eras: {
      title: (division: string) => `${division}の時代`,
      note: '毎年の年末時点の当サイト1位を、タイトルマッチと並べて。',
    },
    disagreed: {
      title: 'こういう判定をもっと見る',
      note: '当サイトのAIジャッジが別の勝者を付けた全試合。',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place: number) => `最大の番狂わせ${place}位`,
      note: '当サイトのEloが一番予想していなかった勝利を見る。',
    },
  },
};
