import { formatNumber } from '@/core/format';
import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'UFC 史上最胶着的比赛',
    description: '裁判分歧回合最多的判定，逐回合列出每位裁判认为谁赢。',
  },
  title: '史上最胶着的比赛',
  intro: (alike, split, rounds) => {
    const which = split === rounds ? `全部 ${rounds} 个回合` : `${rounds} 个回合中的 ${split} 个`;
    return alike === 1
      ? `在我们的数据里，只有一场比赛的裁判在${which}出现分歧。`
      : `在我们的数据里，有 ${alike} 场比赛的裁判在${which}出现分歧。这一场最让我们的 AI 裁判拿不准。`;
  },
  empty: '首次导入数据后，这里会列出最胶着的比赛。',
  where: (result, event, day) => `${result}。${event}，${day}。`,
  rounds: '每个回合谁赢了',
  roundByRound: '逐回合查看',
  list: {
    rest: '榜单其余部分',
    titles: '最胶着的冠军战',
    of: (name) => `最胶着：${name}`,
    filter: '哪些比赛',
    all: '所有比赛',
    titleFights: '冠军战',
    byDivision: '按级别',
    byYear: '按年份',
    split: (split, rounds) => `${split}/${rounds}`,
    splitNote: '个回合裁判有分歧',
    sure: (percent) => `${percent}%`,
    sureNote: '我们 AI 裁判的把握',
    none: '我们的数据里没有计分卡齐全的此类比赛。',
  },
  note: (total) =>
    `取自 ${formatNumber(total, 'zh')} 场判定，每场都有各位裁判的逐回合打分和我们 AI 裁判的打分。先按裁判选出不同胜者的回合数排序，再按我们 AI 裁判的犹豫程度排序。胶着不代表判错。`,
};
