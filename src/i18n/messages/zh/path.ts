import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: '胜利之路：从一位 UFC 选手到任意另一位',
    description:
      'A 赢了 B，B 赢了 C：两位 UFC 选手之间最短的胜利链。从 Matt Serra 到 Jon Jones 只要四步。',
  },
  kicker: '胜利之路',
  title: '谁赢了赢过……的人',
  intro: '选两位选手，我们找出从一位到另一位最短的胜利链。',
  found: {
    title: (from, to, steps) =>
      steps === 1 ? `${from} 赢了 ${to}` : `从 ${from} 到 ${to}，共 ${steps} 步`,
    text: (steps, met) =>
      steps === 1
        ? '不用绕路：这一场真的发生过。'
        : `${steps} 场胜利，一场接一场。${met ? '' : '在本站的比赛里，两人从未交手。'}`,
  },
  none: {
    title: (from, to) => `从 ${from} 到 ${to} 没有路`,
    text: '顺着每一场胜利，以及败者的胜利往下找，始终到不了那里。',
    reverse: '反过来试试',
  },
  form: { from: '从', to: '到', submit: '寻找路线' },
  beat: '赢了',
  where: (event, day) => `${event}，${day}`,
  more: {
    title: '更多奇妙路线',
    pair: (from, to) => `从 ${from} 到 ${to}`,
    through: (names) => `途经 ${names}`,
    steps: (steps) => `${steps} 步`,
    surprise: '随机来一条',
  },
  note: '始终是最短路线，依据本站比赛的官方结果。并非每一对都有路线。这只是个游戏，不代表谁会赢。',
};
