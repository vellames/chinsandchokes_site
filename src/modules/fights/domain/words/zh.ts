import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in Simplified Chinese. Same shape as `en.ts`: read its header first.
 * Chinese has no plural forms; a space goes between Chinese and Latin letters or figures.
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

const LATIN = /^[\x21-\x7e]|[\x21-\x7e]$/;

/** "头部打击、击倒和抱摔"; a space around 和 next to Latin letters or figures: "1、2 和 3". */
const list = (items: readonly string[]) => {
  if (items.length <= 1) return items.join('');
  const head = items.slice(0, -1).join('、');
  const last = items.at(-1) ?? '';
  const gap = LATIN.test(head.slice(-1)) || LATIN.test(last.slice(0, 1)) ? ' ' : '';
  return `${head}${gap}和${gap}${last}`;
};

const numbers = (items: readonly number[]) => list(items.map(String));

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: '一致判定',
  decision_split: '分歧判定',
  decision_majority: '多数判定',
};

const ending = (method: WinMethod, round: number) => {
  if (method === 'ko_tko') return `第 ${round} 回合 KO/TKO`;
  if (method === 'submission') return `第 ${round} 回合降服`;
  if (method === 'dq') return `第 ${round} 回合取消资格`;
  return DECISIONS[method];
};

const judgesDisagreed = (rounds: readonly number[]) =>
  `裁判们在第 ${numbers(rounds)} 回合上出现了分歧。`;

const place = (rank: number) => (rank === 0 ? '冠军' : `第 ${rank} 名`);

export const zh: Words = {
  text: {
    list,
    /** No space between sentences in Chinese. */
    sentences: (parts: readonly string[]) => parts.join(''),
  },

  stance: {
    Orthodox: '正架',
    Southpaw: '反架',
    Switch: '正反架切换',
    'Open Stance': '开放式站架',
    Sideways: '侧身站架',
  },

  division: {
    Flyweight: '蝇量级',
    Bantamweight: '雏量级',
    Featherweight: '羽量级',
    Lightweight: '轻量级',
    Welterweight: '次中量级',
    Middleweight: '中量级',
    'Light Heavyweight': '轻重量级',
    Heavyweight: '重量级',
    "Women's Strawweight": '女子草量级',
    "Women's Flyweight": '女子蝇量级',
    "Women's Bantamweight": '女子雏量级',
    "Women's Featherweight": '女子羽量级',
    "Men's pound for pound": '男子 P4P',
    "Women's pound for pound": '女子 P4P',
    Catchweight: '约定体重',
    'Catch Weight': '约定体重',
    'Open Weight': '无差别级',
    'Super Heavyweight': '超重量级',
  },

  story: {
    decision: (method: Decision) => DECISIONS[method],
    ending,
    endingAlone: (method: WinMethod, round: number) => ending(method, round),
    result: (winner: string, method: WinMethod, round: number) =>
      `${winner}，${ending(method, round)}`,
    draw: '平局',
    noContest: '无结果',
    aiAhead: (name: string, score: number, otherScore: number) => `${name} ${score}–${otherScore}`,
    aiEven: (a: number, b: number) => `平分，${a}–${b}`,
    versus: (a: string, b: string) => `${a} vs ${b}`,

    headline: {
      noContest: (a: string, b: string) => `${a} vs ${b} 以无结果收场`,
      draw: (a: string, b: string) => `${a} vs ${b} 战成平局`,
      dq: (winner: string, loser: string) => `${loser} 被取消资格，${winner} 获胜`,
      koTko: (winner: string, loser: string, round: number) =>
        `${winner} 第 ${round} 回合终结 ${loser}`,
      submission: (winner: string, loser: string, round: number) =>
        `${winner} 第 ${round} 回合降服 ${loser}`,
      oneRound: (a: string, b: string) => `${a} vs ${b}：胜负只差一个回合`,
      split: (a: string, b: string) => `${a} vs ${b}：裁判意见分歧`,
      majority: (winner: string, loser: string) => `${winner} 在三张计分卡中的两张上险胜 ${loser}`,
      unanimous: (winner: string, loser: string) => `${winner} 在三张计分卡上全部胜过 ${loser}`,
    },

    dek: {
      noContest: (round: number) =>
        `比赛在第 ${round} 回合被叫停，官方记录中不计入任何一方的战绩。`,
      finish: (o: { detail: string | null; time: string; round: number; card: CardAtFinish }) => {
        const when = `${o.detail ? `${o.detail}，` : ''}第 ${o.round} 回合 ${o.time}。`;
        if (o.card.kind === 'none') return when;
        if (o.card.kind === 'even') return `${when}在此之前，我们的 AI 裁判给出的是平分。`;
        return o.card.untilThen
          ? `${when}在此之前的 ${o.card.rounds} 个回合，我们的 AI 裁判判 ${o.card.name} 领先。`
          : `${when}${o.card.rounds} 个回合过后，我们的 AI 裁判判 ${o.card.name} 领先。`;
      },
      noScores: '这场比赛没有留下逐回合的打分记录，所以我们只展示结果和数据。',
      unconfirmed: '我们无法确认裁判的逐回合打分，所以只展示结果。',
      oneRound: (round: number, title: boolean) =>
        `除了一个回合，裁判们的打分完全一致。分歧出在第 ${round} 回合，${title ? '它决定了这场冠军战的结果' : '它决定了这场比赛的胜负'}。`,
      agreed: '三位裁判对每个回合的胜者看法一致。',
      disagreed: judgesDisagreed,
    },

    noAi: {
      endedEarly: '未打满一个回合',
      notScored: '我们的 AI 裁判未打分',
    },

    roundTitle: {
      finish: (round: number) => `第 ${round} 回合：终结`,
      won: (round: number, name: string) => `第 ${round} 回合：${name}`,
      split: (round: number) => `第 ${round} 回合：裁判分歧`,
      plain: (round: number) => `第 ${round} 回合`,
      onOurCard: (round: number, name: string) => `第 ${round} 回合：我们的计分卡判给 ${name}`,
      even: (round: number) => `第 ${round} 回合：平分`,
    },

    round: {
      noStrikes: '双方都没有命中有效打击。',
      sameStrikes: (landed: number) => `双方各命中 ${landed} 次有效打击。`,
      moreStrikes: (name: string, landed: number, otherLanded: number) =>
        `${name} 命中 ${landed} 次有效打击，对手 ${otherLanded} 次。`,
      actions: (name: string, did: RoundActions) => {
        const parts = [
          did.knockdowns > 0 && `打出 ${did.knockdowns} 次击倒`,
          did.takedowns && `抱摔 ${did.takedowns.attempted} 次成功 ${did.takedowns.landed} 次`,
          did.control && `控制对手 ${did.control}`,
          did.submissions > 0 && `尝试降服 ${did.submissions} 次`,
        ].filter((part) => typeof part === 'string');
        return `${name}：${parts.join('，')}。`;
      },
      deduction: (taken: number, name: string) => `主裁判扣了 ${name} ${taken} 分。`,
      allJudges: (judges: number, name: string) =>
        `${judges === 3 ? '三位裁判全部' : `${judges} 位裁判全部`}把这一回合判给了 ${name}。`,
      votes: (sides: readonly { name: string; votes: number }[], even: number) =>
        `裁判：${[...sides.map((s) => `${s.votes} 位判给 ${s.name}`), ...(even > 0 ? [`${even} 位判平`] : [])].join('，')}。`,
    },

    factors: {
      'head strikes': '头部打击',
      'body strikes': '身体打击',
      'leg strikes': '腿部打击',
      knockdowns: '击倒',
      takedowns: '抱摔',
      'control time': '控制时间',
      'submissions and reversals': '降服与反转',
      'non-significant strikes': '非有效打击',
    },

    lessons: {
      'head strikes': '打中头部的干净一击，是裁判最容易看到的东西。先数这些，再去数总出拳数。',
      'body strikes': '打身体的攻击不太能让观众叫起来，但同样算作有效的打击。',
      'leg strikes': '低扫真正得分，是在它改变了对手移动方式的时候。别只看那一脚，要看对手的站架。',
      knockdowns: '击倒是一个回合里最明显的伤害信号。裁判先看伤害，再看主动性。',
      takedowns: '抱摔得不得分，要看它带来了什么。抱摔成功之后，问问上位的选手用这个位置做了什么。',
      'control time': '把人压住，在能带来打击或降服威胁的时候才最有分量。裁判首先看的就是这一点。',
      'submissions and reversals': '一次降服尝试只要真正让对手陷入危险，就算数，哪怕对手逃脱了。',
      'non-significant strikes': '一个回合里没有更大的事情发生时，缠抱和地面上的小打击会积少成多。',
    },

    cards: {
      noAi: '我们的 AI 裁判没有给这场比赛打分。它需要完整的数据，以及现行规则下的五分钟回合。',
      unconfirmed: '我们无法确认官方的逐回合打分，所以这里只有我们的计分卡。',
      notPublic: '这场比赛没有公开的官方计分卡，所以这里只有我们的。',
      disagreed: judgesDisagreed,
      agreed: '裁判们对每个回合的胜者看法一致。',
      deduction: (o: { points: number; name: string; round: number; included: boolean }) =>
        `主裁判在第 ${o.round} 回合扣了 ${o.name} ${o.points} 分${o.included ? '，这里的每张计分卡都已算上' : ''}。`,
    },
  },

  eloReason: {
    draw: {
      favorite: (me: string) => `我们的 Elo 预计 ${me} 会赢，所以平局要丢一点分。`,
      underdog: (me: string) => `我们的 Elo 预计 ${me} 会输，所以平局能加一点分。`,
      even: '我们的 Elo 认为这是一场势均力敌的比赛，所以平局几乎不改变什么。',
    },
    clearFavorite: {
      won: (me: string) => `我们的 Elo 预计 ${me} 会赢，所以这场胜利的分量较轻。`,
      lost: (me: string) => `我们的 Elo 预计 ${me} 会赢，所以这场失利丢的分更多。`,
    },
    favorite: {
      won: (me: string) => `按我们的 Elo，${me} 是热门，所以这场胜利的分量稍轻一些。`,
      lost: (me: string) => `按我们的 Elo，${me} 是热门，所以这场失利丢的分稍多一些。`,
    },
    even: '我们的 Elo 认为这是一场势均力敌的比赛。',
    underdog: {
      won: (me: string) => `按我们的 Elo，${me} 是不被看好的一方，所以这场胜利的分量更重。`,
      lost: (me: string) => `按我们的 Elo，${me} 是不被看好的一方，所以这场失利丢的分稍少一些。`,
    },
    clearUnderdog: {
      won: (me: string) => `我们的 Elo 预计 ${me} 会输，所以这场胜利的分量重得多。`,
      lost: (me: string) => `我们的 Elo 预计 ${me} 会输，所以这场失利丢的分较少。`,
    },

    counted: {
      draw: '平局几乎不计分量。',
      finish: '终结比势均力敌的判定分量更重。',
      comeback: (winner: string) =>
        `不算终结的那一串进攻，${winner} 在数据上是落后的，所以这算一场逆转，分量较轻。`,
      clearFinish: (winner: string) =>
        `${winner} 在数据上领先，又完成了终结，这是分量最重的一种胜利。`,
      closeFinish: (winner: string) =>
        `${winner} 在一场数据接近的比赛里完成了终结，所以分量不如一边倒的终结。`,
      oneSidedDecision: '这是一场一边倒的判定，分量几乎和终结一样重。',
      decision: '判定的分量不如一边倒的终结。',
      splitDecision: '裁判意见分歧，而分歧判定的分量很轻。',
      closeDecision: '计分卡上比分接近，而势均力敌的判定分量较轻。',
    },

    passed: (o: { decision: boolean; me: string; them: string; won: boolean }) =>
      `${o.decision ? '裁判一致判定' : '胜负很明确'}，所以 ${o.me} 也${o.won ? '排到了' : '落到了'} ${o.them} ${o.won ? '前面' : '后面'}。`,
    newToRanking: (me: string) => `${me} 刚进入我们的排名，而早期的比赛会让数字变动更大。`,
    otherResults: '这个数字也会随当晚的其他结果变动，这一次它们的影响超过了这场比赛本身。',
  },

  headlines: {
    passed: (winner: string, loser: string) => `${winner} 刚刚超过了 ${loser}`,
    gained: (name: string, gain: number) => `${name} 涨了 ${gain} 分`,
    atBest: '处于生涯最高',
    belowBest: (below: number) => `比生涯最高低 ${below} 分`,
    disagreement: (o: { votes: number; cards: number; winner: string; ours: string }) => {
      const judges =
        o.votes === 0
          ? '官方裁判'
          : o.votes === o.cards && o.cards === 3
            ? '三位裁判全部'
            : `${o.votes} 位裁判`;
      return `${judges}判 ${o.winner} 胜。我们的 AI 裁判判 ${o.ours} 胜。`;
    },
    differentRounds: (rounds: readonly number[]) =>
      `在第 ${numbers(rounds)} 回合，它和多数裁判的看法不同。`,
    differentRound: (o: {
      round: number;
      story: string;
      name: string;
      sure: number;
      barely: boolean;
    }) =>
      `差别出在第 ${o.round} 回合。${o.story}我们的 AI 裁判把这一回合判给了 ${o.name}，${o.barely ? '把握只有' : '把握为'} ${o.sure}%。`,
    career: {
      atPeak: (active: boolean) => (active ? '正处于生涯最高点' : '在生涯最高点离开'),
      belowPeak: (below: number, day: string) => `比 ${day} 的巅峰低 ${below} 分`,
      peak: (peak: number, day: string) => `巅峰：${peak}，${day}`,
    },
  },

  era: {
    reign: (o: { years: number; from: number; to: number }) =>
      o.years === 1 ? `1 年，${o.from}` : `连续 ${o.years} 年，${o.from} 至 ${o.to}`,
    title: {
      none: '该级别还没有过冠军战。',
      otherOnce: (name: string) => `最近一场冠军战的胜者是 ${name}。`,
      others: (o: {
        differed: number;
        years: number;
        who: readonly { name: string; years: readonly number[] }[];
      }) => {
        const who = o.who.map((w) => `${w.name}（${w.years.join('、')}）`).join('、');
        const when = o.differed === o.years ? '每一年' : `${o.years} 年中有 ${o.differed} 年`;
        return `${when}，最近一场冠军战的胜者另有其人：${who}。`;
      },
      sameFrom: (year: number) =>
        `从 ${year} 年起，最近一场冠军战的胜者也是这位选手。在那之前没有冠军战。`,
      same: (years: number) =>
        years === 1
          ? '最近一场冠军战的胜者也是这位选手。'
          : '每一年，最近一场冠军战的胜者也都是这位选手。',
    },
    summary: (o: { eras: number; latest: { name: string; lead: number | null } | null }) => {
      const held =
        o.eras === 0
          ? '还没有人连续三年排在我们的第 1 名。'
          : `有 ${o.eras} 位选手曾连续三年或更久排在我们的第 1 名。`;
      if (!o.latest) return held;
      const ahead = o.latest.lead === null ? '' : `，领先我们的第 2 名 ${o.latest.lead} 分`;
      return `${held}最近一年的第 1 名是 ${o.latest.name}${ahead}。`;
    },
  },

  career: {
    recordWithNoContests: (record: string, noContests: number) =>
      `${record}（${noContests} 场无结果）`,
    views: {
      all: '全部',
      title: '冠军战',
      finishes: '终结',
      losses: '失利',
    },
    eloNote: {
      retired: (day: string) => `退役前的最终 Elo，${day} 一战之后`,
      inactive: (day: string) => `最后一场计入的比赛（${day}）之后我们的 Elo`,
      active: (o: { through: string; afterLast: number | null; unranked: boolean }) =>
        [
          `我们的 Elo，比赛统计至 ${o.through}。`,
          o.afterLast !== null && `最近一战刚结束时是 ${o.afterLast}。`,
          o.unranked && '尚未进入排名：需要打满三场 UFC 比赛。',
        ]
          .filter(Boolean)
          .join(''),
    },
  },

  matchup: {
    caveats: {
      menAndWomen: '男女选手在 UFC 从不交手，所以我们的 Elo 没法比较他们。',
      unrated: '我们的 Elo 需要双方都有一场计入评分的比赛，所以这里没有胜率可以展示。',
      weights: '两人在不同的体重打比赛，而我们的 Elo 对体型一无所知。',
      inactive: (name: string) =>
        `${name} 目前不在 UFC 活跃，所以这里用的是最后一场计入的比赛之后的 Elo。`,
      newcomer: (name: string) => `${name} 刚进入我们的排名，所以这个数字还可能大幅变动。`,
    },
    headline: {
      sideBySide: (a: string, b: string) => `${a} 与 ${b}，并排对比`,
      tooClose: '我们的 Elo 分不出高下',
      clearFavorite: (name: string) => `${name} 是明显的热门`,
      edge: (name: string) => `${name} 略占上风`,
    },
    sameElo: '两人的 Elo 相同，所以胜率各占一半。',
    chance: (o: { ahead: string; apart: number; share: number; coinFlip: boolean }) =>
      [
        `${o.ahead} 领先 ${o.apart} 分 Elo。`,
        `差距这么大的两位选手打 100 场，我们的 Elo 预计领先的一方大约赢 ${o.share} 场。`,
        ...(o.coinFlip ? ['这和抛硬币差不多。'] : []),
      ].join(''),
  },

  rating: {
    official: {
      notRanked: '未进排名',
      notRankedLabel: 'UFC 官方前 15 名之外',
      champion: '冠军',
      place: (rank: number) => `第 ${rank} 名`,
      label: (o: {
        division: string | null;
        others: readonly { rank: number; division: string }[];
      }) =>
        [
          `${o.division ? `${o.division}，` : ''}UFC 官方排名`,
          ...o.others.map((other) => `${other.division}${place(other.rank)}`),
        ].join('，'),
    },
    officialPlace: (o: { rank: number; division: string | null }) =>
      `${o.division ?? ''}${place(o.rank)}`,
    officialLine: (o: { rank: number; division: string | null }) =>
      `UFC ${o.division ?? ''}${place(o.rank)}`,
  },

  gym: {
    moved: (name, move) => `${name}（当年${move === 'joined' ? '加入' : '离开'}）`,
    years: {
      span: (from: number, to: number) => `${from} 至 ${to}`,
      since: (year: number) => `${year} 年至今`,
      joined: (year: number) => `${year} 年加入`,
      until: (year: number) => `至 ${year} 年`,
      seen: (year: number) => `${year} 年在此`,
    },
  },

  gap: {
    topics: {
      volume: '输出',
      defense: '防守',
      accuracy: '命中率',
      takedowns: '抱摔',
      control: '控制',
      age: '年龄',
      reach: '臂展',
    },
    rate: (value: number) => value.toFixed(1),
    share: (value: number) => `${Math.round(100 * value)}%`,
    versus: (a: string, b: string) => `${a} vs ${b}`,
    years: (years: number) => `相差 ${years} 岁`,
    inches: (inches: number) => `相差 ${inches} 英寸`,
    volume: (one: string, n: string, two: string, m: string) =>
      `${one} 每分钟命中 ${n} 次有效打击，${two} 为 ${m} 次。`,
    defense: (one: string, n: string, two: string, m: string) =>
      `${one} 每分钟被命中 ${n} 次有效打击，${two} 为 ${m} 次。`,
    accuracy: (one: string, n: string, two: string, m: string) =>
      `${one} 打出的有效打击有 ${n} 命中，${two} 为 ${m}。`,
    takedowns: (one: string, n: string, two: string, m: string) =>
      `${one} 每 15 分钟完成 ${n} 次抱摔，${two} 为 ${m} 次。`,
    control: (one: string, n: string, two: string, m: string) =>
      `${one} 一场比赛里有 ${n} 的时间处于控制，${two} 为 ${m}。`,
    born: (a: string, yearA: string, b: string, yearB: string) =>
      `${a} 生于 ${yearA} 年，${b} 生于 ${yearB} 年。`,
    reach: (longer: string, inches: number, shorter: string, otherInches: number) =>
      `${longer} 的臂展为 ${inches}″，${shorter} 为 ${otherInches}″。`,
  },
};
