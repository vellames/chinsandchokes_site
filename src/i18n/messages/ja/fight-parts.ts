import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('ja');
const list = (items: readonly string[]) => items.join('、');

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: '当サイトのElo',
    ourAiJudge: '当サイトのAIジャッジ',
    latestFights: '最近の試合',
    round: (round: number) => `第${round}ラウンド`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round: number) => `R${round}`,
    percent: (value: number) => `${value}%`,
    /** A fighter's place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `${division}${rank}位`,
    /** A part of a whole: "3 of 7" takedowns, "1:20 of 5:00" on the ground. */
    of: (part: number | string, whole: number | string) => `${part} / ${whole}`,
    /** The link that opens the rest of a list. */
    showOther: (count: number) => `残り${count}件を表示`,
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'サブミッション',
      decision: '判定',
      dq: '反則',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: '頭への打撃',
      body: 'ボディへの打撃',
      leg: '脚への打撃',
      takedowns: 'テイクダウン',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division: string) => `${division}ランキングの全体`,
    all: 'すべて',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (points: number) => `1位のリードは<b>${points}</b>`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: '試合数',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: '判定',
  },
  eventList: {
    byYear: '年別の大会',
  },
  fightElo: {
    title: '当サイトのEloへの影響',
    /** `<link>` wraps the words that link to the page about the method. */
    intro: '意外な結果ほど数字は大きく動きます。明確な勝利も同じです。<link>仕組みを見る</link>',
    /** The Elo before and after the fight. */
    fromTo: (before: number, after: number) => `${before} → ${after}`,
    wholeNight: 'この夜は2試合以上あったので、これはひと晩全体での変動です。',
  },
  fightList: {
    /** The top line of a fight: "Lightweight title. Submission in round 2". `how` already starts with a capital. */
    heading: (division: string, isTitle: boolean, how: string) =>
      `${division}${isTitle ? 'タイトルマッチ' : ''}。${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event: string, day: string) => `${event}、${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card: string) => `当サイトのAIジャッジ：<b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: '勝者が違う',
  },
  fightResults: {
    official: '公式結果',
    wins: (name: string) => `${name}の勝ち`,
    /** How it ended, with the judges' totals when there are any: "Unanimous decision: 30–27, 29–28, 29–28". */
    ended: (how: string, totals: string | null) => (totals ? `${how}：${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: '決着時点の当サイトのAIジャッジ',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent: number, close: boolean) =>
      `最も僅差のラウンド：確信度${close ? 'わずか' : ''}${percent}%`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name: string, percent: number, judgesHad: string | null) =>
      `${name}、確信度${percent}%${judgesHad ? `。ジャッジの多数は${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'スタッツ',
    significant: '有効打',
    knockdowns: 'ノックダウン',
    submissionAttempts: 'サブミッション試行',
    control: 'コントロール時間',
    groundTime: 'グラウンドの時間',
  },
  groupIndex: {
    intro: '当サイトに載っている選手の数つきです。',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'すべての国',
    allTeams: 'すべてのチーム',
    /** A big value: the place in our table of countries or teams. */
    place: (place: number) => `${place}位`,
    /** The label under the place: "No. 3" + "country today, with 40 points". */
    countryToday: (points: number) => `今日の国別順位（${points}ポイント）`,
    teamToday: (points: number) => `今日のチーム別順位（${points}ポイント）`,
    /** The label under a percentage. */
    fightsWon: '試合の勝率',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws: boolean) => `勝ち–負け${draws ? '–引き分け' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'タイトルマッチの戦績',
    /** The label under a number of fighters. */
    inTop: (top: number) => `当サイトの階級別トップ${top}入りの選手`,
    amongBest: (men: number, women: number) =>
      `歴代の男子ベスト${men}・女子ベスト${women}入りの選手`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: () => '当サイト掲載の選手',
    recordNote:
      '戦績に数えているのは、選手がここで練習していたとわかっている試合だけです。ほかの数字は、各選手の最新の所属チームを使っています。',
    noRecordNote:
      '選手がここで練習していた年がわからないため、戦績はありません。リストは各選手の最新の所属チームを使っています。',
    rankedToday: '現在のランカー',
    /** `name` is the country or the team. */
    nobodyRanked: (name: string) => `${name}の選手は、今は当サイトのランキングにいません。`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through: string | null) =>
      `UFCの現役選手を当サイトのElo順に並べています${through ? `。${through}までの試合を反映` : ''}。`,
    bestEver: '歴代ベスト',
    everyone: 'ここに載っている全選手',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team: boolean) =>
      `各選手が試合直後に記録した最高Elo順です。現役かどうかにかかわらず全員を数えます${team ? '。その夜がこのジムに来る前でも、離れたあとでも同じです' : ''}。`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count: number) => `男子<count>（${number(count)}）</count>`,
    women: (count: number) => `女子<count>（${number(count)}）</count>`,
    showTop: (count: number) => `上位${count}人を表示`,
    showAll: (count: number) => `全${count}人を表示`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event: string, day: string) => `${event}後、${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name: string) => `${name}、新しい順`,
    none: '試合の記録がありません。',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name: string) => `${name}に勝ち`,
      loss: (name: string) => `${name}に負け`,
      draw: (name: string) => `${name}と引き分け`,
      no_contest: (name: string) => `${name}戦はノーコンテスト`,
    },
    /** A badge on a title fight. */
    title: 'タイトル',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: '当サイトのランキング',
    ufcRanking: 'UFCランキング',
    lastFight: '前戦',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: '前戦、直近3年',
    notInTop: 'UFCトップ15圏外',
  },
  roundPanel: {
    control: 'コントロール',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name: string | null, percent: number, factors: readonly string[]) =>
      `当サイトのAIジャッジは<b>${name ?? 'どちらにも付けず'}</b>${name === null ? '' : 'に付け'}、確信度は${percent}%でした。${factors.length > 0 ? `特に影響した要素：${list(factors)}。` : ''}`,
    cutShort:
      'ジャッジが採点するのは最後まで行われたラウンドだけなので、このラウンドに採点はありません。',
    notScored:
      '当サイトのAIジャッジはこのラウンドを採点していません。スタッツがそろっていて、現行ルールの5分ラウンドであることが必要です。',
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name: string) => `${name}： `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'テイクダウン試行、1分ごと',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: '成功',
    stopped: '失敗',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed: number, tried: number) => `${tried}回中${landed}回成功`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: '試行なし',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time: string) => `${time}に試合終了`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time: string, name: string, landed: boolean) =>
      `${time} ${name}、${landed ? '成功' : '失敗'}`,
    /** The same for screen readers. */
    attempt: (time: string, name: string, landed: boolean) =>
      `${time}：${name}、${landed ? '成功' : '失敗'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: '互角',
    /** Column header: the name of the judge. */
    judge: 'ジャッジ',
    total: '合計',
    /** Row header: how sure our AI judge was of each round. */
    howSure: '確信度',
  },
  teamFights: {
    title: '所属選手の試合結果',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total: number, first: string, last: string, team: string) =>
      `${first}年から${last}年までの${number(total)}試合です。選手が${team}で練習していたとわかっている試合だけを数えています。`,
    howTheyEnded: '決着の内訳',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: '決まり手',
    won: '勝ち',
    lost: '負け',
    runsHigh:
      'すべての試合で所属チームがわかるわけではありません。わかるのは有名な選手に多く、そうした選手は少し多く勝ちます。そのため、この数字はやや高めに出ます。2つのジムで練習していた選手は、両方に数えます。',
    biggestWins: '最大の勝利',
    byOpponentElo: '試合当日の対戦相手のElo順です。',
    whoWonMost: 'ここで一番多く勝った選手',
    whileHere: (team: string) => `${team}で練習していた間の勝敗です。キャリア全体ではありません。`,
    showMore: (count: number) => `さらに${count}件を表示`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter: string, opponent: string) => `<b>${fighter}</b>が${opponent}に勝ち`,
      loss: (fighter: string, opponent: string) => `<b>${fighter}</b>が${opponent}に負け`,
      draw: (fighter: string, opponent: string) => `<b>${fighter}</b>が${opponent}と引き分け`,
      no_contest: (fighter: string, opponent: string) => `<b>${fighter}</b> vs. ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how: string, event: string, isTitle: boolean, day: string) =>
      `${how}。${event}${isTitle ? '（タイトルマッチ）' : ''}、${day}`,
  },
  teamHistory: {
    title: '所属チームの移り変わり',
    intro: '年がわかっているジムです。選手は同時に2つ以上のジムで練習することもあります。',
    /** The tooltip of a bar: the gym and its years ("Since 2019", "2012 to 2015"). */
    stay: (gym: string, years: string) => `${gym}、${years}`,
    alsoListed: (gyms: readonly string[]) =>
      `年は不明ですが、ほかに記載のあるジム：${list(gyms)}。`,
  },
};
