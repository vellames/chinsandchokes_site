import type { Messages } from '..';
import { formatNumber } from '@/core/format';

const number = (value: number) => formatNumber(value, 'zh');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'UFC 之外谁最强？PFL、KSW、Oktagon 和 Rizin 排名',
    description: '我们自己的 PFL、KSW、Oktagon 和 Rizin 各级别排名，只看比赛结果。',
  },
  empty: { title: '排名即将上线', text: '第一批榜单很快会出现在这里。' },
  /** The way back to the UFC rankings. */
  ufc: 'UFC 排名',
  title: 'UFC 之外',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day: string) =>
    `PFL、KSW、Oktagon 和 Rizin 里谁最强？和我们的 UFC 排名用同一套 Elo，只看比赛结果。比赛统计至 ${day}。`,
  /** The label of the links to each promotion. */
  promotions: '赛事组织',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent: number, fights: number, since: number) =>
    `自 ${since} 年以来的 ${number(fights)} 场比赛中，我们的 Elo 看好的一方赢了 ${percent}%。`,
  /** The title of the list of leaders. */
  leaders: (name: string) => `${name} 各级别第 1 名`,
  seeAll: (name: string) => `查看 ${name} 排名`,
  how: {
    title: '谁能上榜',
    who: '在该组织至少打过两场，最近一场在过去 18 个月内，而且据我们所知之后没有在别处比赛。一个级别至少要有五名这样的选手。',
    missing:
      '我们用过去的比赛检验过这些数字，每场只用赛前已有的结果。刚退役或刚换组织的选手可能仍在榜上。',
    link: '我们的 Elo 如何运作',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name: string) => `${name} Elo 排名`,
    metaDescription: (name: string, divisions: number) =>
      `用我们的 Elo 看 ${name} ${divisions} 个级别的最强选手：只看结果，并标出每个数字的误差。`,
    all: '所有赛事组织',
    title: (name: string) => `${name} 排名`,
    intro: (name: string, day: string) =>
      `按我们的 Elo 排出的各级别前 10 名。它统计我们所知的所有职业比赛，不只是 ${name} 的比赛。比赛统计至 ${day}。`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points: number) =>
      `每个 Elo 下面的数字是误差。三次里有两次，真实水平应该落在这个范围内。这里通常约为 ±${points}，所以榜上相邻的选手往往难分高下。`,
    note: '战绩只算在该组织的比赛。打过 UFC 的选手，其个人页面显示的是最后一场 UFC 比赛后的 Elo，所以数字可能不同。',
  },
  table: {
    fighter: '选手',
    elo: '我们的 Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record: string, day: string) => `在此战绩 ${record}，最近一场 ${day}`,
  },
};
