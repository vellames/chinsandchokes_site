import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: '每日选手：猜猜是哪位 UFC 选手',
    description: '每天一位新选手，六次机会。每次都会告诉你哪些猜对了、答案在哪个方向。',
  },
  empty: '首次导入数据后，第一位每日选手就会登场。',
  kicker: (day) => `每日选手 · ${day}`,
  traits: {
    division: '级别',
    country: '国家',
    stance: '站架',
    born: '出生',
    debut: (promotion) => `${promotion} 首秀`,
    best: '最高 Elo',
  },
  facts: (wins, fights, promotion, best) =>
    `${promotion} ${fights} 战 ${wins} 胜。${best === null ? '' : `最高 Elo：${best}。`}`,
  teaser: {
    title: '这位选手是谁？',
    text: '每天一位，六次机会。每猜一次，画像就更清晰。',
    action: '开始今天的游戏',
  },
};
