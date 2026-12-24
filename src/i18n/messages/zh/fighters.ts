import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: '选手：战绩、数据和每一场比赛',
    description: '查找任何一位在 UFC 打过比赛的选手：职业战绩、数据，以及逐回合的每一场比赛。',
  },
  title: '选手',
  intro:
    '所有在 UFC、Contender Series 或 Road to UFC 打过比赛的选手。点开一个名字，可以看到战绩、数据和每一场比赛。',
  search: '选手姓名',
  submit: '搜索',
  letters: '名字的首字母',
  results: (total: number, name: string | null, letter: string | null) =>
    `${name ? `“${name}”：` : ''}${letter ? `以 ${letter.toUpperCase()} 开头：` : ''}${total.toLocaleString('zh-CN')} 位选手`,
  none: '没有匹配的选手。请检查拼写，或者只输入姓氏试试。',
  previous: '上一页',
  next: '下一页',
};
