import type { Messages } from '..';

/** The words of the client components ('use client'). They travel to the browser: keep it small. */
export const client: Messages['client'] = {
  theme: {
    group: '主题',
    system: '跟随系统',
    light: '浅色',
    dark: '深色',
    lightTheme: '浅色主题',
    darkTheme: '深色主题',
  },
  language: '语言',
  error: {
    kicker: '出了点问题',
    title: '裁判叫停，站立重开',
    text: '这个页面没能加载出来。请稍后再试。',
    retry: '重试',
  },
  peakQuestion: {
    peak: (peak: number, when: string) => `巅峰 ${peak}，${when}`,
    verdict: (right: boolean, name: string, points: number) =>
      `${right ? '答对了' : '这次没猜中'}。${name} 的巅峰高出 ${points} 分。`,
    sideBySide: '并排对比两人',
  },
  eloChart: {
    label: (name: string) => `${name} 每场比赛后的 Elo。用左右方向键逐场查看。`,
    announce: (point: {
      day: string;
      result: string;
      opponent: string;
      elo: number;
      change: string;
    }) =>
      `${point.day}：对阵 ${point.opponent}，${point.result}，Elo ${point.elo}，${point.change}`,
    versus: (result: string, opponent: string) => `${result}，对阵 ${opponent}`,
    opponentElo: (elo: number) => `当晚 Elo ${elo}`,
    toElo: (elo: number) => `至 Elo ${elo}`,
    roundByRound: '逐回合',
    /** The legend of the dots: short. */
    won: '胜',
    lostOrDrew: '负或平',
    titleWon: '冠军战获胜',
  },
  careerFilter: {
    show: '显示',
    option: (label: string, count: number) => `${label}，${count.toLocaleString('zh-CN')} 场比赛`,
  },
  roundExplorer: {
    choose: '选择回合',
    round: (number: number) => `第 ${number} 回合`,
    tab: (number: number) => `R${number}`,
  },
  daily: {
    title: '这位选手是谁？',
    intro: '六次机会。青柠色表示猜对了。箭头表示答案更大还是更小。',
    solved: (guesses) => `第 ${guesses} 次猜中`,
    lost: (name) => `答案是 ${name}`,
    picture: '每日选手的模糊画像',
    sharper: '每猜一次，画像就更清晰。',
    field: '输入选手名字',
    submit: '猜',
    left: (guesses) => `还剩 ${guesses} 次`,
    unknown: (name) => `没有叫“${name}”的选手。请从列表里选。`,
    repeated: (name) => `你已经猜过 ${name} 了。`,
    failed: '没有提交成功，请再试一次。',
    yourGuesses: '你猜过的选手',
    guess: (number) => `第 ${number} 次`,
    higher: '答案更大',
    lower: '答案更小',
    right: '正确',
    wrong: '不对',
    seeFights: '查看全部比赛',
    card: '可以分享的成绩卡，不会透露名字。',
    share: '分享成绩卡',
    copied: '已复制',
    shared: (day, score) => `每日选手，${day}：${score}/6`,
    next: (hours, minutes) => `距下一位选手还有 ${hours} 小时 ${minutes} 分`,
    run: '你的战绩',
    inARow: '连续天数',
    solvedOf: '猜中',
    ofPlayed: (solved, played) => `${played} 次中 ${solved} 次`,
    best: '最佳',
    guesses: (count) => `${count} 次`,
    note: '只保存在这个浏览器里，无需账号。每天美国东部时间午夜换一位新选手。',
  },
  shareBar: {
    send: '发给朋友',
    copied: '链接已复制',
  },
};
