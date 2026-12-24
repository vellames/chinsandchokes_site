import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'UFC Elo 纪录：最高数字与最大冷门',
    description: 'UFC 选手达到过的最高 Elo，以及我们的 Elo 最没料到的那些胜利。',
  },
  title: 'Elo 纪录',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'UFC 选手达到过的最高数字，以及我们的 Elo 最没料到的那些胜利。<link>我们的 Elo 如何运作</link>',
  empty: '第一次评分更新之后，纪录会显示在这里。',
  upsets: {
    title: '最大的冷门',
    text: '这里的胜率是我们的 Elo 在赛前给胜者的。双方此前都至少有三个计入评分的比赛夜。',
    beat: (winner: string, loser: string) => `${winner} 击败 ${loser}`,
    /** `how` has no full stop. */
    where: (how: string, event: string, day: string) => `${how}。${event}，${day}`,
    percent: (value: number) => `${value}%`,
    /** Short. */
    chance: '胜率',
  },
  peaks: {
    title: '历史上达到过的最高 Elo',
    text: '每位选手在一场比赛刚结束时的最好数字，只用到那一晚为止发生的事。',
    after: (event: string, day: string) => `${event} 之后，${day}`,
  },
  years: {
    title: '每一年的最高 Elo',
    text: '在当年打过比赛的所有人里，取当年最后一场比赛之后最高的数字。',
  },
};
