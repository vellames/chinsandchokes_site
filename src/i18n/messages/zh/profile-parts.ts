import type { Messages } from '..';

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  shared: {
    /** Under the big number of a fighter. */
    ourElo: '我们的 Elo',
    highestElo: '最高 Elo',
    ourRanking: '我们的排名',
    rank: (rank: number) => `第 ${rank} 名`,
    rankAt: (rank: number, division: string) => `${division}第 ${rank} 名`,
    notRanked: '未进排名',
    /** "在 UFC". */
    inPromotion: (promotion: string) => `在 ${promotion}`,
    born: '出生',
    height: '身高',
    reach: '臂展',
    stance: '站架',
    inches: (inches: number) => `${inches}″`,
    percent: (whole: number) => `${whole}%`,
    methods: {
      decision: '判定',
      koTko: 'KO/TKO',
      submission: '降服',
      disqualification: '取消资格',
    },
    averageFight: '平均每场比赛',
    ourNo1: '我们的第 1 名',
    lastTitleFight: '最近一场冠军战',
    versus: 'vs',
  },
  careerList: {
    opponent: '对手',
    howAndWhere: '方式与赛事',
    points: '分数',
    eloAfter: '赛后 Elo',
    opponentElo: (elo: number) => `当晚 Elo ${elo}`,
    /** A badge: short. */
    title: '冠军战',
    /** Chinese has no capitals: the name as it comes. */
    decision: (name: string) => name,
    /** "降服，第 2 回合，3:41", "第 3 回合", "分歧判定". */
    ending: (method: string | null, round: number | null, time: string | null) => {
      const when = round === null ? null : `第 ${round} 回合${time === null ? '' : `，${time}`}`;
      return [method, when].filter(Boolean).join('，');
    },
    where: (event: string | null, day: string) => (event ? `${event}，${day}` : day),
    aiJudge: (card: string) => `我们的 AI 裁判：<card>${card}</card>`,
    differentWinner: '胜者不同',
    trainedAt: (name: string, teams: readonly string[]) => `${name} 当时训练于 ${teams.join('、')}`,
    /** `<sr>` is only for screen readers, `<elo>` is the number shown. */
    eloChange: (before: number, after: number) => `<sr>，从 ${before} 到 </sr><elo>${after}</elo>`,
    /** "下一场之前 −12". `fighter.fights.elo` quotes this label. */
    beforeNext: (change: string) => `下一场之前 ${change}`,
    /** "为什么 +45". `fighter.fights.elo` quotes this label. */
    why: (change: string, opponent: string) => `为什么 ${change}<sr>，对阵 ${opponent}</sr>`,
    roundByRound: '逐回合',
    seeFight: '查看比赛',
    linkLabel: (link: string, opponent: string, day: string) => `${link}：${opponent}，${day}`,
  },
  compareForm: {
    first: '第一位选手',
    second: '第二位选手',
    submit: '对比',
  },
  eraTimeline: {
    rows: '上面一行：我们的第 1 名。下面一行：最近一场冠军战。',
  },
  fighterCareer: {
    results: { win: '胜', loss: '负', draw: '平局', noContest: '无结果' },
    /** A shaded stretch of the chart. Never "champion from X to Y". */
    titleStretch: (division: string, from: string, to: string | null) =>
      `${division}冠军头衔，${to ? `${from} 至 ${to}` : `自 ${from} 起`}`,
    chartIntro: '每场比赛刚结束时我们的 Elo。选一个点，看看那一晚。',
    mostWon: '单场涨分最多',
    mostLost: '单场丢分最多',
    against: (opponent: string, day: string) => `对阵 ${opponent}，${day}`,
    shaded:
      '阴影：从赢下一场冠军战开始，到该级别有别人赢下冠军战为止。被放弃或被剥夺的腰带不在我们的数据里。',
    bestWins: '最有分量的胜利',
    bestWinsIntro: (name: string) => `${name} 击败过的最强选手，按他们当晚的 Elo 排列。`,
    win: (how: string, day: string) => `${how}，${day}`,
    /** Short. */
    eloThatNight: '当晚 Elo',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws: boolean) => `战绩<sr>，胜场在前${draws ? '，平局在最后' : ''}</sr>`,
    lastFights: (count: number) => `近 ${count} 场`,
    teams: () => '团队',
    peak: (elo: number, day: string | null) => (day ? `${elo}，${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: '每分钟命中的有效打击',
    ofThrown: (percent: number) => `命中率 ${percent}%`,
    absorbed: '每分钟被命中的有效打击',
    takedowns: '每 15 分钟抱摔次数',
    ofTried: (percent: number) => `成功率 ${percent}%`,
    /** Under a percentage. */
    control: '的时间控制着对手',
    intro: (minutes: number) =>
      `数据来自本站收录的 ${minutes} 分钟比赛。有效打击指所有远距离的打击，加上近身和地面上的重击。`,
    endings: '比赛如何结束',
    method: '方式',
    won: '胜',
    lost: '负',
    legend: '青柠色：胜。空心：负。只算本站收录的比赛。',
    agreement: (same: number, decisions: number) =>
      `<b>${decisions} 场判定中的 ${same} 场</b>，我们的 AI 裁判选出的胜者和官方裁判相同。`,
  },
  fighterMap: {
    title: '控制发生在哪里',
    more: (name) => `${name} 的比赛进入地面的时间比大多数人多。`,
    less: (name) => `${name} 的比赛进入地面的时间比大多数人少。`,
    same: (name) => `${name} 的比赛进入地面的时间和其他人差不多。`,
    controls: (name, time, average) =>
      `在 15 分钟的比赛里，${name} 控制对手 ${time}。平均为 ${average}。`,
    places: '比赛发生在哪里',
    percent: (share) => `${share}%`,
    place: { distance: '远距离', clinch: '缠抱', ground: '地面' },
    averagePlaces: (distance, clinch, ground) =>
      `平均：远距离 ${distance}%，缠抱 ${clinch}%，地面 ${ground}%。`,
    byPosition: '各位置的控制时间',
    position: {
      halfGuard: '半防守',
      back: '背后',
      guard: '防守内',
      side: '侧控',
      mount: '骑乘',
      ground: '其他地面位置',
      clinch: '缠抱',
    },
    positionNote: '每 15 分钟比赛中的分钟数。竖线标出平均值。',
    strikes: '有效打击落在哪里',
    target: { head: '头部', body: '躯干', leg: '腿部' },
    average: (value) => `平均：${value}`,
    alike: (name) => `谁的打法像 ${name}？`,
    closestStar: (name) => `明星选手中，${name} 最接近`,
    closest: (name) => `${name} 最接近`,
  },
  matchupHeader: {
    divisions: (a: string, b: string) => `${a} vs ${b}`,
    ranked: (division: string, a: number, b: number) =>
      `${division} · 我们排名的第 ${a} 名 vs 第 ${b} 名`,
    /** "轻量级第 3 名", "轻量级未进排名", "未进排名". */
    place: (rank: number | null, division: string | null) =>
      `${division ?? ''}${rank ? `第 ${rank} 名` : '未进排名'}`,
    compareOthers: '对比另外两位',
    favors: '我们的 Elo 看好谁',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name: string, elo: number) => `<sr>的胜率属于 </sr>${name}，Elo ${elo}`,
  },
  namedFighters: {
    title: () => '本文提到的选手',
    ranked: (rank: number, division: string, champion: boolean) =>
      `${champion ? 'UFC 冠军。' : ''}我们的排名：${division}第 ${rank} 名`,
    unranked: '战绩和每一场比赛',
  },
  reignList: {
    years: '年份',
    bestElo: '最高 Elo',
    widestLead: '最大领先',
    lastTitleFightLabel: '最近一场冠军战：',
    label: (division: string) => `${division}：每一位第 1 名`,
    yearCount: (years: number) => `${years} 年`,
    points: (points: number) => `${points} 分`,
    /** A badge: short. */
    era: '时代',
    span: (from: number, to: number) => (from === to ? String(from) : `${from} 至 ${to}`),
    show: (name: string, span: string) => `显示 ${name} 的每一年，${span}`,
    yearByYear: (name: string, span: string) => `${name}，${span}，逐年`,
    year: '年份',
    elo: 'Elo',
    lead: '对我们第 2 名的领先',
    endOf: (year: number) => `${year} 年底`,
    noTitleFight: '还没有冠军战',
    sameFighter: '同一位选手',
  },
  searchSkeleton: {
    fights: '正在加载比赛',
    fighters: '正在加载选手',
  },
  sideBySide: {
    title: '数据对比',
    intro: (a: string, b: string) =>
      `左边是 ${a}，右边是 ${b}。能分出好坏的地方，青柠色标出更好的数字。`,
    unknown: '未知',
    ourElo: '我们的 Elo',
    ufcRanking: 'UFC 排名',
    ufcRankingHint: '仅供参考。它从不影响我们的 Elo。',
    notRankedByUfc: '未进排名',
    record: '战绩',
    proRecord: '职业战绩',
    body: '身体条件',
    bodyNote: '这里不分好坏',
    averageNote: '本站收录的 UFC、Contender Series 和 Road to UFC 比赛',
    landed: '每分钟命中的有效打击',
    moreIsBetter: '越多越好',
    absorbed: '每分钟被命中的有效打击',
    fewerIsBetter: '越少越好',
    accuracy: '有效打击命中率',
    ofThrown: '占打出的有效打击',
    takedowns: '每 15 分钟抱摔次数',
    control: '控制时间',
    ofFight: '占比赛时间',
  },
  sourcesBox: {
    title: '我们的依据',
  },
};
