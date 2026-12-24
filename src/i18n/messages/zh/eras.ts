import type { Messages } from '..';

const points = (n: number) => `${n} 分`;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: '用 Elo 看 UFC 的时代：每个级别逐年由谁统治',
    description:
      '每年年底我们 Elo 的第 1 名，旁边是最近一场冠军战的胜者。看看 UFC 每个级别里谁在榜首待得最久。',
  },
  kicker: '时代 · 我们 Elo 的第 1 名，逐年',
  title: '谁统治过每个级别？',
  legend: {
    no1: {
      term: '我们的第 1 名',
      text: '年底时该级别 Elo 最高的选手，只算此前 18 个月内打过比赛的人。',
    },
    era: {
      term: '一个时代',
      text: (years: number) => `同一位第 1 名连续 ${years} 年或更久。时间线上为青柠色。`,
    },
    none: {
      term: '没有时代',
      text: (years: number) => `第 1 名不断易主、没有人守满 ${years} 年的年份。时间线上为灰色。`,
    },
  },
  empty: '第一次评分更新之后，时代会显示在这里。',
  men: '男子',
  women: '女子',
  columns: { division: '级别', now: '我们现在的第 1 名', longest: '最长的时代' },
  standing: {
    lastYear: (year: number) => `最后一个有比赛的年份：${year}`,
    fresh: (year: number) => `${year} 年新上榜首`,
    streak: (years: number, since: number) => `连续 ${years} 年，自 ${since} 年起`,
  },
  longest: (years: number, from: number, to: number) => `${years} 年，${from} 至 ${to}`,
  noEra: {
    title: '还没有时代',
    text: (years: number) => `没有人守满 ${years} 年`,
  },
  note: '时间线从我们的数据里该级别有比赛的第一年开始。选一个级别，可以看到每一年、第 1 名的 Elo，以及最近一场冠军战的胜者。',
  division: {
    metaTitle: (division: string) => `UFC ${division}的时代：我们 Elo 的第 1 名，逐年`,
    metaDescription: (division: string, longest: { name: string; reign: string } | null) =>
      `每年年底谁领跑${division}，旁边是最近一场冠军战的胜者。${longest ? `${longest.name} 在榜首待得最久：${longest.reign}。` : ''}`,
    kicker: (division: string) => `<eras>时代</eras> · ${division}`,
    menu: '级别',
    title: (division: string) => `谁统治过${division}？`,
    eras: '各个时代',
    /** Short. */
    span: (from: number, to: number) => `${from} 至 ${to}`,
    asNo1: (years: number) => `${years} 年排在我们的第 1 名`,
    best: (elo: number, lead: number | null) =>
      `年底最高 Elo ${elo}${lead === null ? '' : ` · 最大领先 ${points(lead)}`}`,
    line: {
      title: '一条线看完整段历史',
      text: '每年一个方块。上面一行是我们的第 1 名。下面一行说明同一位选手是否也赢下了该级别最近的一场冠军战。',
    },
    reigns: {
      title: '每一位第 1 名，从最近的开始',
      text: '每位选手一行，而不是每年一行。展开一行可以看到每一年。',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed: number, compared: number) => `${compared} 年中的 ${agreed} 年`,
        text: '在有冠军战记录的年份里，我们的第 1 名也是最近一场冠军战的胜者。',
      },
      lead: {
        figure: points,
        text: (first: string, second: string, year: number) =>
          `对我们第 2 名的最大领先：${first} 领先 ${second}，${year} 年。`,
      },
      names: {
        figure: (fighters: number) => `${fighters} 位选手`,
        text: (year: number | undefined) =>
          `${year === undefined ? '' : `自 ${year} 年以来`}曾以我们的第 1 名结束一年。`,
      },
    },
    notes: {
      no1: '<strong>我们的第 1 名。</strong>按每位选手最近一场比赛刚结束时的 Elo，取最高的一位，只算最近一场比赛在这个级别、且距年底不超过 18 个月的选手。赢下该级别最近一场冠军战的选手仍算在这个级别，即使之后去别的级别打过比赛。',
      title:
        '<strong>最近一场冠军战。</strong>该级别最近一场冠军战的胜者，包括临时冠军战。我们不记录被放弃或被剥夺的腰带，所以这个名字可能属于一位已经离开这个级别的选手。<link>我们的 Elo 如何运作</link>',
    },
  },
};
