import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('zh-CN');
const list = (items: readonly string[]) => items.join('、');

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  common: {
    ourElo: '我们的 Elo',
    ourAiJudge: '我们的 AI 裁判',
    latestFights: '最近比赛',
    round: (round: number) => `第 ${round} 回合`,
    /** Two or three characters. */
    roundShort: (round: number) => `R${round}`,
    percent: (value: number) => `${value}%`,
    rankAt: (rank: number, division: string) => `${division}第 ${rank} 名`,
    /** "3/7" takedowns, "1:20/5:00" on the ground. */
    of: (part: number | string, whole: number | string) => `${part}/${whole}`,
    showOther: (count: number) => `显示其余 ${count} 条`,
    methods: {
      ko_tko: 'KO/TKO',
      submission: '降服',
      decision: '判定',
      dq: '取消资格',
    },
    stats: {
      head: '头部打击',
      body: '身体打击',
      leg: '腿部打击',
      takedowns: '抱摔',
    },
  },
  divisionTop: {
    fullRanking: (division: string) => `${division}完整排名`,
    all: '全部',
    leadsBy: (points: number) => `第 1 名领先 <b>${points}</b> 分`,
  },
  endingBars: {
    fights: '比赛',
    /** Short. */
    decisions: '判定',
  },
  eventList: {
    byYear: '按年份看赛事',
  },
  fightElo: {
    title: '它对我们的 Elo 有什么影响',
    intro: '意外的结果让数字变动更大，明确的胜利也是。<link>了解运作方式</link>',
    fromTo: (before: number, after: number) => `${before} 至 ${after}`,
    wholeNight: '那一晚不止一场比赛，所以这是整晚的变动。',
  },
  fightList: {
    /** "轻量级冠军战。第 2 回合降服". */
    heading: (division: string, isTitle: boolean, how: string) =>
      `${division}${isTitle ? '冠军战' : ''}。${how}`,
    eventOn: (event: string, day: string) => `${event}，${day}`,
    aiCard: (card: string) => `我们的 AI 裁判：<b>${card}</b>`,
    /** A badge: short. */
    differentWinner: '胜者不同',
  },
  fightResults: {
    official: '官方结果',
    wins: (name: string) => `${name} 获胜`,
    ended: (how: string, totals: string | null) => (totals ? `${how}：${totals}` : how),
    aiWhenItEnded: '比赛结束时我们的 AI 裁判',
    closest: (percent: number, close: boolean) =>
      `最接近的回合：${close ? '把握只有' : '把握'} ${percent}%`,
  },
  fightStrip: {
    lean: (name: string, percent: number, judgesHad: string | null) =>
      `${name}，把握 ${percent}%${judgesHad ? `。多数裁判判给 ${judgesHad}` : ''}`,
  },
  fightTotals: {
    stat: '数据项',
    significant: '有效打击',
    knockdowns: '击倒',
    submissionAttempts: '降服尝试',
    control: '控制时间',
    groundTime: '地面时间',
  },
  groupIndex: {
    intro: '附本站收录的选手人数。',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: '全部国家',
    allTeams: '全部团队',
    place: (place: number) => `第 ${place} 名`,
    countryToday: (points: number) => `今日国家排名，${points} 分`,
    teamToday: (points: number) => `今日团队排名，${points} 分`,
    fightsWon: '的比赛获胜',
    winsAndLosses: (draws: boolean) => `胜和负${draws ? '，平局在最后' : ''}`,
    titleFights: '冠军战战绩',
    inTop: (top: number) => `人进入我们某个级别的前 ${top} 名`,
    amongBest: (men: number, women: number) =>
      `人位列史上最强的 ${men} 位男子和 ${women} 位女子选手`,
    fighters: () => '位选手收录于本站',
    recordNote:
      '战绩只统计我们确知选手当时在这里训练的比赛。其他数字用的是每位选手最新登记的团队。',
    noRecordNote:
      '我们不知道这些选手是哪些年在这里训练的，所以没有战绩。名单用的是每位选手最新登记的团队。',
    rankedToday: '目前在榜',
    nobodyRanked: (name: string) => `目前没有来自 ${name} 的选手在我们的排名里。`,
    activeByElo: (through: string | null) =>
      `按我们的 Elo 排列的 UFC 活跃选手${through ? `，比赛统计至 ${through}` : ''}。`,
    bestEver: '历史最强',
    everyone: '这里收录的所有人',
    byPeak: (team: boolean) =>
      `按每位选手在一场比赛刚结束时达到过的最高 Elo 排列。所有人都算，不论是否活跃${team ? '，哪怕那一晚是在加入这家拳馆之前或离开之后' : ''}。`,
    men: (count: number) => `男子 <count>（${number(count)}）</count>`,
    women: (count: number) => `女子 <count>（${number(count)}）</count>`,
    showTop: (count: number) => `显示前 ${count} 名`,
    showAll: (count: number) => `显示全部 ${count} 名`,
    afterEvent: (event: string, day: string) => `${event} 之后，${day}`,
  },
  latestFights: {
    recentFirst: (name: string) => `${name}，从最近的开始`,
    none: '没有比赛记录。',
    against: {
      win: (name: string) => `击败 ${name}`,
      loss: (name: string) => `负于 ${name}`,
      draw: (name: string) => `战平 ${name}`,
      no_contest: (name: string) => `对阵 ${name}，无结果`,
    },
    title: '冠军战',
  },
  rankingList: {
    ourRanking: '我们的排名',
    ufcRanking: 'UFC 排名',
    lastFight: '最近一战',
    lastFightAndYears: '最近一战，近 3 年',
    notInTop: '不在 UFC 前 15 名',
  },
  roundPanel: {
    control: '控制',
    aiVerdict: (name: string | null, percent: number, factors: readonly string[]) =>
      `我们的 AI 裁判${name === null ? '<b>没有判给任何一方</b>' : `把这一回合判给了 <b>${name}</b>`}，把握 ${percent}%。${factors.length > 0 ? `影响最大的是：${list(factors)}。` : ''}`,
    cutShort: '裁判只给打完的回合打分，所以这一回合没有分数。',
    notScored: '我们的 AI 裁判没有给这一回合打分。它需要完整的数据，以及现行规则下的五分钟回合。',
    /** Keep the space at the end. */
    of: (name: string) => `${name}： `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: '抱摔尝试，逐分钟',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: '成功',
    stopped: '被防住',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed: number, tried: number) => `${tried} 次中成功 ${landed} 次`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: '没有尝试',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time: string) => `比赛在 ${time} 结束`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time: string, name: string, landed: boolean) =>
      `${time} ${name}，${landed ? '成功' : '被防住'}`,
    /** The same for screen readers. */
    attempt: (time: string, name: string, landed: boolean) =>
      `${time}：${name}，${landed ? '成功' : '被防住'}`,
  },
  scorecards: {
    even: '平分',
    judge: '裁判',
    total: '总分',
    howSure: '它的把握',
  },
  teamFights: {
    title: '它的比赛打得怎么样',
    intro: (total: number, first: string, last: string, team: string) =>
      `${first} 至 ${last} 年的 ${number(total)} 场比赛，只算我们确知选手当时在 ${team} 训练的那些。`,
    howTheyEnded: '比赛如何结束',
    method: '方式',
    won: '胜',
    lost: '负',
    runsHigh:
      '我们并不知道每场比赛时选手所在的团队，而名气大的选手我们知道得更多，他们赢得也多一点。所以这些数字略微偏高。在两家拳馆训练的选手，两边都算。',
    biggestWins: '最有分量的胜利',
    byOpponentElo: '按对手当晚的 Elo 排列。',
    whoWonMost: '谁在这里赢得最多',
    whileHere: (team: string) => `在 ${team} 训练期间的胜负，不是整个生涯的。`,
    showMore: (count: number) => `再显示 ${count} 条`,
    row: {
      win: (fighter: string, opponent: string) => `<b>${fighter}</b> 击败 ${opponent}`,
      loss: (fighter: string, opponent: string) => `<b>${fighter}</b> 负于 ${opponent}`,
      draw: (fighter: string, opponent: string) => `<b>${fighter}</b> 战平 ${opponent}`,
      no_contest: (fighter: string, opponent: string) => `<b>${fighter}</b> vs ${opponent}`,
    },
    where: (how: string, event: string, isTitle: boolean, day: string) =>
      `${how}。${event}${isTitle ? '（冠军战）' : ''}，${day}`,
  },
  teamHistory: {
    title: '历年团队',
    intro: '我们知道年份的拳馆。一位选手可以同时在不止一家训练。',
    stay: (gym: string, years: string) => `${gym}，${years}`,
    alsoListed: (gyms: readonly string[]) => `另有登记但没有年份：${list(gyms)}。`,
  },
};
