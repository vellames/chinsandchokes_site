import type { Messages } from '..';

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name: string) => `${name}：战绩、数据和每一场比赛`,
    description: (name: string, record: string | null, fights: number) =>
      `${name}${record ? ` 的职业战绩为 ${record}` : ''}。${fights} 场比赛逐回合呈现，附官方计分卡和我们的 AI 裁判。`,
  },
  compare: '和另一位选手对比',
  /** Chips: short. */
  parts: {
    elo: '历年 Elo',
    numbers: '数据',
    teams: '团队',
  },
  everyFight: '每一场比赛',
  keepExploring: '继续探索',
  fights: {
    /** “为什么” and “下一场之前” are the labels of the list under it (`profileParts.careerList`). */
    elo: '每一晚在我们的 Elo 里值多少分。点开“为什么”可以看到分数从哪里来。“下一场之前”是数字在两场比赛之间的变动：过去的对手赢了，和他们的那场比赛分量就更重；他们输了，分量就更轻。',
    elsewhere:
      '在其他赛事的比赛也列在这里。它们在我们的 Elo 里按 UFC 比赛 41% 的分量计算，体现在“下一场之前”和新人进入 UFC 时的数字里。',
    older: (fights: number) => `显示更早的 ${fights} 场比赛`,
    note: '分数和赛后 Elo 只用到那一晚为止发生的事。同一晚的其他结果也算数，所以偶尔一场胜利反而会丢几分。无结果和取消资格的比赛不算。早期的淘汰赛一晚要打好几场：整晚的变动记在最后一场上。',
  },
  stories: (name: string) => `关于 ${name} 的报道`,
  explore: {
    rival: {
      title: (name: string, rival: string) => `${name} vs ${rival}`,
      note: (rival: string, rank: number) =>
        `今天我们的 Elo 看好谁。${rival} 是我们的第 ${rank} 名。`,
    },
    ranking: {
      title: (division: string) => `${division}排名`,
      note: (fighters: number) => `全部 ${fighters} 位选手，按我们的 Elo 排列。`,
    },
    eras: {
      title: (division: string) => `${division}的时代`,
      note: '每年年底我们的第 1 名，旁边是冠军战。',
    },
    peak: {
      title: (place: number) => `历史最高 Elo 榜第 ${place} 名`,
      note: '看看最高的数字和最大的冷门。',
    },
    disagreed: {
      title: '我们的 AI 裁判在哪里看法不同',
      note: (decisions: number) => `${decisions} 场判定的胜者不同。`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: '综合格斗选手',
    height: (inches: number) => `${inches} in`,
  },
};
