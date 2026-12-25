import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `击败 ${opponent}。`;
  return outcome === 'loss' ? `负于 ${opponent}。` : `对阵 ${opponent}。`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  emptyTitle: '第一批报道即将上线',
  percent: (value: number) => `${value}%`,
  /** For search engines and shared links. */
  meta: {
    title: 'UFC Elo 排名，每场比赛逐回合打分',
    description:
      '谁是 UFC 最强的选手？我们自己的 Elo 排名，分级别呈现；每场比赛逐回合展示，官方记分卡与我们的 AI 裁判并列。',
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: '谁是 UFC <best>最强</best>的选手？',
    text: '每位选手都有一个数字，就是我们的 Elo。赢了就涨。击败强手，涨得更多。',
    howItWorks: '这个数字怎么算',
    compare: '对比两位选手',
    leaders: '眼下最强，不分体重',
    line: (division: string, champion: boolean, form: string | null) => {
      const title = champion ? `${division}冠军` : division;
      return form ? `${title} · ${form}` : title;
    },
    seeTop: (listed: number) => `查看 P4P 前 ${listed} 名`,
  },
  moves: {
    title: (event: string) => `${event} 上谁的数字动了`,
    /** `headline` has no period. */
    text: (headline: string | null, day: string) =>
      `${headline ? `${headline}。` : ''}${day} 赢得或丢掉的分数。`,
    climbs: '涨幅最大',
    drops: '跌幅最大',
    climbed: (outcome: Outcome, opponent: string, ending: string) =>
      `${against(outcome, opponent)}${ending}`,
    dropped: (
      outcome: Outcome,
      opponent: string,
      elo: number,
      place: { rank: number; division: string } | null,
    ) =>
      `${against(outcome, opponent)}现为 ${elo}${place ? `，${place.division}第 ${place.rank} 名` : ''}`,
    seeAll: (fights: number) => `查看全部 ${fights} 场比赛`,
  },
  eras: {
    kicker: '时代',
    title: '谁统治过每个级别？',
    text: (fighter: string, division: string, reign: string) =>
      `每年年底我们 Elo 的第 1 名，旁边是最近一场冠军战的胜者。${fighter} 曾是我们的${division}第 1 名：${reign}。`,
    reign: (fighter: string, reign: string) => `${fighter}，${reign}`,
    more: '查看各个时代',
  },
  question: {
    kicker: '猜一猜',
    title: '谁达到过更高的 Elo？',
    /** It follows the number. */
    when: (event: string, day: string) => `${event} 之后，${day}`,
  },
  upset: {
    kicker: '有记录以来最大的冷门',
    title: (winner: string, loser: string, chance: number) =>
      `${winner} 击败了 ${loser}。我们的 Elo 给胜者的胜率是 ${chance}%。`,
    /** `ending` has no period. */
    text: (ending: string, event: string, day: string) => `${ending}。${event}，${day}`,
  },
  judge: {
    title: '我们的 AI 裁判在哪里看法不同',
    text: '最近的判定比赛里，它判出的胜者和官方裁判不同的那些。',
    eventDay: (event: string, day: string) => `${event}，${day}`,
    roundByRound: '逐回合看这场比赛',
    also: '这些比赛它也有不同看法',
    cards: (official: string, ai: string | null) =>
      `官方：${official}。我们的 AI 裁判：${ai ?? ''}。`,
    every: '每一场比赛，逐回合',
  },
  divisions: {
    title: '每个体重谁最强',
    text: (officialDay: string | null) =>
      `这是我们的排序，旁边附上每位选手在 UFC 官方排名${officialDay ? `（${officialDay}）` : ''}里的位置，仅供参考。`,
    label: '级别',
    full: (division: string) => `${division}完整排名`,
  },
  peaks: {
    title: '历史上达到过的最高 Elo',
    text: '每位选手最好的数字。',
    when: (event: string, day: string) => `${event} 之后，${day}`,
    more: '全部纪录和最大的冷门',
  },
  news: {
    title: '新闻与解析',
    all: '全部报道',
  },
};
