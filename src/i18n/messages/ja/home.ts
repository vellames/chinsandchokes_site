import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `${opponent}に勝利。`;
  return outcome === 'loss' ? `${opponent}に敗戦。` : `${opponent}と対戦。`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: '最初の記事は準備中です',
  /** A number as a share, in large type. */
  percent: (value: number) => `${value}%`,
  /** For search engines and shared links. */
  meta: {
    title: 'EloによるUFCランキングと、全試合のラウンド別採点',
    description:
      'UFCで一番強いのは誰だ？当サイト独自のEloランキングを階級別に。全試合をラウンドごとに、公式スコアカードと当サイトのAIジャッジを並べて掲載。',
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: 'UFCで<best>一番強い</best>のは誰だ？',
    text: '選手ひとりにつき数字はひとつ。当サイトのEloです。勝てば上がります。強い相手に勝てば、もっと上がります。',
    howItWorks: '数字の仕組み',
    compare: '2人の選手を比較',
    leaders: '今、全階級を通じたトップ',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division: string, champion: boolean, form: string | null) => {
      const title = champion ? `${division}王者` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed: number) => `パウンド・フォー・パウンドのトップ${listed}を見る`,
  },
  moves: {
    title: (event: string) => `${event}で動いた選手`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline: string | null, day: string) =>
      `${headline ? `${headline}。` : ''}${day}に増減したポイントです。`,
    climbs: '上昇幅トップ',
    drops: '下落幅トップ',
    /** Who gained points: the result, then how the fight ended (`ending`, like "Split decision"). */
    climbed: (outcome: Outcome, opponent: string, ending: string) =>
      `${against(outcome, opponent)}${ending}`,
    /** Who lost points: the result, then today's Elo and, in our top 15, the place in the division. */
    dropped: (
      outcome: Outcome,
      opponent: string,
      elo: number,
      place: { rank: number; division: string } | null,
    ) =>
      `${against(outcome, opponent)}現在${elo}${place ? `、${place.division}${place.rank}位` : ''}`,
    seeAll: (fights: number) => `全${fights}試合を見る`,
  },
  eras: {
    kicker: '時代',
    title: '各階級を支配したのは誰か？',
    /** `reign` is how long, from the domain: "3 years in a row, 2018 to 2020". */
    text: (fighter: string, division: string, reign: string) =>
      `毎年の年末時点の当サイトElo1位を、直近のタイトルマッチの勝者と並べています。${fighter}は${division}で当サイトの1位でした：${reign}。`,
    /** The tooltip of one block of the strip. */
    reign: (fighter: string, reign: string) => `${fighter}、${reign}`,
    more: '時代を見る',
  },
  question: {
    kicker: '当ててみよう',
    title: 'Eloが高かったのはどっち？',
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event: string, day: string) => `${event}後、${day}`,
  },
  upset: {
    kicker: '記録上最大の番狂わせ',
    title: (winner: string, loser: string, chance: number) =>
      `${winner}が${loser}に勝利。当サイトのEloでは、勝者の勝利確率は${chance}%でした。`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO in round 1". */
    text: (ending: string, event: string, day: string) => `${ending}。${event}、${day}`,
  },
  judge: {
    title: '当サイトのAIジャッジが食い違った試合',
    text: '最近の判定のうち、公式ジャッジと勝者が違った試合です。',
    eventDay: (event: string, day: string) => `${event}、${day}`,
    roundByRound: 'この試合をラウンドごとに見る',
    also: 'ここでも食い違いました',
    /** Both come from the domain: "Strickland, split decision" and "Chimaev 48–47". */
    cards: (official: string, ai: string | null) =>
      `公式：${official}。当サイトのAIジャッジ：${ai ?? ''}。`,
    every: '全試合をラウンドごとに',
  },
  divisions: {
    title: '各階級で一番強いのは誰か',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay: string | null) =>
      `当サイトの順位です。参考として、${officialDay ? `${officialDay}時点の` : ''}UFC公式ランキングでの順位も載せています。`,
    /** The name of the control that picks a division. */
    label: '階級',
    full: (division: string) => `${division}ランキングの全体`,
  },
  peaks: {
    title: '歴代最高Elo',
    text: '各選手の最高の数字です。',
    when: (event: string, day: string) => `${event}後、${day}`,
    more: '全記録と最大の番狂わせ',
  },
  news: {
    title: 'ニュースと解説',
    all: 'すべての記事',
  },
};
