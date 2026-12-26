import type { Messages } from '..';

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name: string) => `${name}：戦績、スタッツ、全試合`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name: string, record: string | null, fights: number) =>
      `${name}${record ? `のプロ戦績は${record}` : ''}。${fights}試合をラウンドごとに、公式スコアカードと当サイトのAIジャッジつきで。`,
  },
  /** The main button. */
  compare: 'ほかの選手と比較',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'Eloの推移',
    numbers: 'スタッツ',
    teams: 'チーム',
  },
  /** A chip and the title of its section. */
  everyFight: '全試合',
  /** A chip and the title of its section. */
  keepExploring: 'もっと見る',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: 'それぞれの夜が当サイトのEloでどれだけの価値だったかを示します。「なぜ」を開くと、ポイントの理由がわかります。「次戦までに」は、試合と試合の間に数字がどう動いたかです。過去の対戦相手が勝てばその試合の価値は上がり、負ければ下がります。',
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      '他団体の試合も載せています。当サイトのEloではUFCの試合の41%の重みで数え、「次戦までに」と、新しく来た選手の最初の数字に表れます。',
    older: (fights: number) => `以前の${fights}試合を表示`,
    note: 'ポイントと試合後のEloは、その夜までに起きたことだけを使っています。同じ夜のほかの結果も数えるので、ごくまれに、勝っても数ポイント減ることがあります。ノーコンテストと反則決着は数えません。昔のトーナメントはひと晩に何試合もありました。ひと晩全体の変動は最後の試合に載せています。',
  },
  stories: (name: string) => `${name}の記事`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name: string, rival: string) => `${name} vs. ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival: string, rank: number) =>
        `今日の時点で当サイトのEloがどちらを有利と見るか。${rival}は当サイトの${rank}位です。`,
    },
    ranking: {
      title: (division: string) => `${division}ランキング`,
      note: (fighters: number) => `全${fighters}選手を当サイトのElo順に。`,
    },
    eras: {
      title: (division: string) => `${division}の時代`,
      note: '毎年の年末時点の当サイト1位を、タイトルマッチと並べて。',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place: number) => `歴代最高Elo${place}位`,
      note: '最高Eloと最大の番狂わせを見る。',
    },
    disagreed: {
      title: '当サイトのAIジャッジが食い違った試合',
      note: (decisions: number) => `勝者が違った判定が${decisions}試合。`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: '総合格闘家',
    height: (inches: number) => `${inches} in`,
  },
};
