import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('zh-CN');

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: '用数字看 UFC 裁判：谁和谁看法一致',
    description:
      '每位 UFC 官方裁判有多常和其他裁判、以及和我们的 AI 裁判把一个回合判给同一位选手。',
  },
  title: '用数字看 UFC 裁判',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    '每位官方裁判有多常和坐在旁边的裁判、以及和我们的 AI 裁判把一个回合判给同一位选手。<link>我们的 AI 裁判如何运作</link>',
  empty: '第一次导入带计分卡的比赛之后，裁判会显示在这里。',
  field: {
    title: '所有裁判合在一起',
    text: (rounds: number, scored: number, judges: number) =>
      `数据来自 ${count(scored)} 场打到判定的比赛里的 ${count(rounds)} 个回合，由 ${count(judges)} 位裁判打分。我们的 AI 裁判是从其中大部分回合学出来的，所以它在这里的数字略微偏高：公平的测试在它自己的页面上。`,
    /** Each one ends a sentence that starts with a percentage: "86.4% 的情况下，……". */
    facts: {
      peers: '的情况下，两位官方裁判把一个回合判给同一位选手',
      ai: '的情况下，我们的 AI 裁判和一位官方裁判判给同一位选手',
      alone: '的情况下，一位裁判独自和另外两位相反',
    },
  },
  table: {
    title: '逐位裁判',
    text: (enough: number) =>
      `执裁 ${enough} 场或更多比赛的裁判，场次多的排在前面。这不是谁判得最好的排名：和别人一致不等于判得对，而遇到更多胶着比赛的裁判，分歧自然更多。相差一两个百分点只是噪声。`,
    columns: {
      judge: '裁判',
      peers: '与其他裁判相同',
      ai: '与我们的 AI 裁判相同',
      alone: '独自一方',
    },
    career: (scored: number, from: string, to: string) =>
      `${count(scored)} 场比赛，${from === to ? from : `${from} 至 ${to}`}`,
    more: (judges: number, enough: number) =>
      `另有 ${count(judges)} 位裁判执裁不足 ${enough} 场。场次这么少，数字全凭运气起伏，所以没有放进表里。`,
  },
  judge: {
    metaTitle: (name: string) => `${name}：用数字看这位 UFC 裁判`,
    metaDescription: (name: string, scored: number, peers: string, ai: string) =>
      `${name} 为 ${scored} 场 UFC 比赛打过分。${peers} 的情况下和另一位官方裁判选出同一个回合胜者，和我们的 AI 裁判相同的比例是 ${ai}。`,
    all: '全部裁判',
    intro: (scored: number, rounds: number, from: string, to: string) =>
      `${from === to ? `${from} 年` : `${from} 至 ${to} 年`}，在 ${count(scored)} 场打到判定的 UFC 比赛中担任官方裁判，共 ${count(rounds)} 个回合。`,
    numbers: (name: string) => `${name} 的数字`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: '的情况下，和另一位官方裁判选出同一个回合胜者',
      ai: '的情况下，和我们的 AI 裁判选出同一个回合胜者',
      alone: '的情况下，独自和另外两位裁判相反',
    },
    allJudges: (share: string) => `所有裁判：${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: '比赛这么少，这些数字全凭运气起伏：一个回合就能让它们变动好几个百分点。<link>我们的 AI 裁判如何运作</link>',
      enough:
        '和别人一致不等于判得对，而遇到更多胶着比赛的裁判，分歧自然更多。<link>我们的 AI 裁判如何运作</link>',
    },
    split: {
      title: '计分卡出现分歧的时候',
      none: '在我们收录的这位裁判的计分卡里，没有分歧判定或多数判定。',
      text: '分歧判定和多数判定，也就是三张计分卡没有判同一位选手获胜的比赛。',
      summary: (
        scored: number,
        had: { readonly winner: number; readonly loser: number; readonly draw: number },
      ) =>
        `${count(scored)} 场比赛。${[
          had.winner > 0 && `${had.winner} 场判胜者领先`,
          had.loser > 0 && `${had.loser} 场判败者领先`,
          had.draw > 0 && `${had.draw} 场判平`,
        ]
          .filter((part) => part !== false)
          .join('，')}。`,
      label: '出现分歧的计分卡',
      recent: (shown: number) => `最近的 ${shown} 场。`,
      beat: (winner: string, loser: string) => `${winner} 击败 ${loser}`,
      /** `how` has no full stop. */
      where: (how: string, event: string, day: string) => `${how}。${event}，${day}`,
      side: { winner: '判胜者领先', loser: '判败者领先', draw: '判平' },
    },
  },
};
