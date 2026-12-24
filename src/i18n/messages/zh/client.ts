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
  shareBar: {
    send: '发给朋友',
    copied: '链接已复制',
  },
};
