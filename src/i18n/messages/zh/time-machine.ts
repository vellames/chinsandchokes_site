import type { Messages } from '..';

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'UFC 排名时光机：1993 年以来的任意一天',
    description:
      '选一天和一个级别：只用那天之前的结果，看我们的 Elo 谁排第一，以及他们如今的位置。',
  },
  empty: '首次导入数据后，时光机就会启动。',
  kicker: (division) => `时光机 · ${division}`,
  title: (day) => `${day}的排名`,
  lead: (first, points, second) =>
    points === 0
      ? `${first} 和 ${second} 以相同的 Elo 并列榜首。`
      : `${first} 是第 1 名，领先 ${second} ${points} 分。`,
  alone: (first) => `名单上只有 ${first}。`,
  future: (names, count) =>
    count === 1
      ? `紧随其后的 ${names} 后来也成为第 1 名。`
      : `紧随其后的 ${names} 后来都成为过第 1 名。`,
  moved: (first, last) => `我们的比赛从 ${first} 到 ${last}。这是我们有的最接近的一天。`,
  bar: {
    title: '历年这一天我们的第 1 名',
    run: (name, from, to) =>
      from === to ? `${name}，${from} 年` : `${name}，${from} 年至 ${to} 年`,
  },
  days: {
    label: '选一天',
    before: '前一个月',
    after: '后一个月',
    any: '你的生日，或任意一天',
    go: '前往',
  },
  divisions: '级别',
  list: {
    title: (division) => `${division}，那一天`,
    columns: '当天的 Elo 和今天的排名',
    none: '在那天之前的 18 个月里，没有人在这个级别比赛。',
    rank: (rank) => `第 ${rank} 名`,
    moved: (places) =>
      places === 0 ? '位置不变' : places > 0 ? `上升 ${places} 位` : `下降 ${-places} 位`,
    retired: '已退役',
    unranked: '未进排名',
    lastFought: (month) => `最近一战：${month}`,
  },
  note: (ranked) =>
    `最后一列是每位选手今天在我们排名里的位置。名单只算那天之前 18 个月内打过比赛的人，并且只用当时已知的结果：这个级别共 ${ranked} 人。`,
};
