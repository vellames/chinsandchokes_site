import type { Messages } from '..';

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    title: (matchup: string) => `${matchup} 计分卡，逐回合`,
    /** `headline` has no period, `dek` is a full sentence. */
    description: (headline: string, dek: string, event: string, day: string) =>
      `${headline}。${dek}${event}，${day}。`,
  },
  where: (event: string, division: string, isTitle: boolean, day: string) =>
    `<event>${event}</event> · ${isTitle ? `${division}冠军战` : division} · ${day}`,
  rematch: '如果今天再打，谁会赢？',
  /** Chips: short. */
  parts: {
    strip: '一图看完',
    scorecards: '计分卡',
    elo: 'Elo 分数',
  },
  roundByRound: '逐回合',
  keepExploring: '继续探索',
  strip: {
    title: '一条图看完整场比赛',
    text: '每根条偏向我们的 AI 裁判判赢这一回合的选手。条越长，它的把握越大。',
  },
  scorecards: {
    title: '计分卡',
    titleStopped: '比赛结束时的计分卡',
  },
  wholeFight: '整场比赛',
  lesson: '下次看比赛可以留意什么',
  stories: '关于这两位选手的报道',
  more: (event: string) => `${event} 的更多比赛`,
  fullCard: '查看完整对阵表',
  explore: {
    rematch: {
      title: '如果两人今天再打',
      note: '我们的 Elo 看好谁，以及并排对比的数据。',
    },
    fighter: '历年 Elo、每一场比赛和数据。',
    ranking: {
      title: (division: string) => `${division}排名`,
      note: (fighters: number) => `全部 ${fighters} 位选手，按我们的 Elo 排列。`,
    },
    eras: {
      title: (division: string) => `${division}的时代`,
      note: '每年年底我们的第 1 名，旁边是冠军战。',
    },
    disagreed: {
      title: '更多这样的判定',
      note: '我们的 AI 裁判判出不同胜者的每一场比赛。',
    },
    upset: {
      title: (place: number) => `最大冷门榜第 ${place} 名`,
      note: '看看我们的 Elo 最没料到的那些胜利。',
    },
  },
};
