import type { Messages } from '..';

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: '当サイトのElo',
    highestElo: '最高Elo',
    ourRanking: '当サイトのランキング',
    /** A place in a ranking. */
    rank: (rank: number) => `${rank}位`,
    /** A place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `${division}${rank}位`,
    notRanked: 'ランク外',
    /** The label of a record in one promotion: "In the UFC". */
    inPromotion: (promotion: string) => `${promotion}での戦績`,
    born: '生年月日',
    height: '身長',
    reach: 'リーチ',
    stance: '構え',
    /** A reach, in inches. */
    inches: (inches: number) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole: number) => `${whole}%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: '判定',
      koTko: 'KO/TKO',
      submission: 'サブミッション',
      disqualification: '反則',
    },
    averageFight: '1試合あたりの平均',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: '当サイトの1位',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: '直近のタイトルマッチ',
    /** Between the two names of a matchup. */
    versus: 'vs.',
  },
  careerList: {
    /** Column headers. */
    opponent: '対戦相手',
    howAndWhere: '決着と大会',
    points: 'ポイント',
    eloAfter: '試合後のElo',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo: number) => `当日のElo ${elo}`,
    /** A badge on a title fight: keep it short. */
    title: 'タイトル',
    /** A kind of decision as the domain names it ("split decision"), as the start of a line. */
    decision: (name: string) => name,
    /**
     * "Submission, round 2, 3:41", "Round 3", "Split decision". `method` is already in the reader's language,
     * `round` is null when the fight went the distance and `time` is the clock of the last round.
     */
    ending: (method: string | null, round: number | null, time: string | null) => {
      const when = round === null ? null : `第${round}ラウンド${time === null ? '' : ` ${time}`}`;
      return [method, when].filter(Boolean).join('、');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event: string | null, day: string) => (event ? `${event}、${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card: string) => `当サイトのAIジャッジ：<card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: '勝者が違う',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name: string, teams: readonly string[]) =>
      `${name}の当時の練習拠点：${teams.join('、')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before: number, after: number) => `<sr>、${before}から</sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 before the next". */
    beforeNext: (change: string) => `次戦までに${change}`,
    /** Opens the reason for the points: "Why +45". `<sr>` is only for screen readers. */
    why: (change: string, opponent: string) => `<sr>${opponent}戦：</sr>なぜ${change}`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'ラウンドごとに',
    seeFight: '試合を見る',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link: string, opponent: string, day: string) => `${link}：${opponent}、${day}`,
  },
  compareForm: {
    first: '1人目の選手',
    second: '2人目の選手',
    submit: '比較する',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: '上の段：当サイトの1位。下の段：直近のタイトルマッチ。',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: { win: '勝ち', loss: '負け', draw: '引き分け', noContest: 'ノーコンテスト' },
    /**
     * A shaded stretch of the chart: "Lightweight title, Jun 1, 2024 to Jun 28, 2025", or "..., since May 9,
     * 2026" while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division: string, from: string, to: string | null) =>
      `${division}タイトル、${to ? `${from}〜${to}` : `${from}から`}`,
    chartIntro: '各試合直後の当サイトのEloです。点を選ぶと、その夜の内容を見られます。',
    mostWon: '最多獲得ポイント',
    mostLost: '最多喪失ポイント',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent: string, day: string) => `vs. ${opponent}、${day}`,
    shaded:
      '網かけ：タイトルマッチに勝ってから、その階級で別の選手がタイトルマッチに勝つまでの期間です。返上や剥奪は当サイトのデータにありません。',
    bestWins: '価値の高い勝利',
    bestWinsIntro: (name: string) => `${name}が勝った相手のうち、試合当日のEloが高かった選手です。`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how: string, day: string) => `${how}、${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: '当日のElo',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws: boolean) => `戦績<sr>（勝ち数が先${draws ? '、引き分けが最後' : ''}）</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count: number) => `直近${count}戦`,
    teams: () => 'チーム',
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo: number, day: string | null) => (day ? `${elo}、${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: '1分あたりの有効打ヒット数',
    ofThrown: (percent: number) => `放った打撃の${percent}%`,
    absorbed: '1分あたりの有効打被弾数',
    takedowns: '15分あたりのテイクダウン数',
    ofTried: (percent: number) => `試みたうちの${percent}%`,
    /** Under a percentage: "45% of the time in control of the opponent". */
    control: '相手をコントロールしていた時間の割合',
    intro: (minutes: number) =>
      `当サイトにある試合${minutes}分ぶんのデータです。有効打とは、距離を取った打撃のすべてと、近距離やグラウンドでの強い打撃のことです。`,
    endings: '試合の決着',
    /** Column headers. */
    method: '決まり手',
    won: '勝ち',
    lost: '負け',
    legend: 'ライム色：勝ち。枠線のみ：負け。当サイトにある試合だけです。',
    agreement: (same: number, decisions: number) =>
      `判定決着<b>${decisions}試合中${same}試合</b>で、当サイトのAIジャッジは公式ジャッジと同じ勝者を選びました。`,
  },
  fighterMap: {
    title: 'どこでコントロールしているか',
    more: (name) => `${name}の試合は、多くの選手よりグラウンドの時間が長めです。`,
    less: (name) => `${name}の試合は、多くの選手よりグラウンドの時間が短めです。`,
    same: (name) => `${name}の試合のグラウンドの時間は、ほかの選手と同じくらいです。`,
    controls: (name, time, average) =>
      `15分の試合で、${name}のコントロール時間は${time}。平均は${average}です。`,
    places: '試合がどの局面で行われるか',
    percent: (share) => `${share}%`,
    place: { distance: 'スタンド', clinch: 'クリンチ', ground: 'グラウンド' },
    averagePlaces: (distance, clinch, ground) =>
      `平均：スタンド${distance}%、クリンチ${clinch}%、グラウンド${ground}%。`,
    byPosition: 'ポジション別のコントロール時間',
    position: {
      halfGuard: 'ハーフガード',
      back: 'バック',
      guard: 'ガード',
      side: 'サイド',
      mount: 'マウント',
      ground: 'その他のグラウンド',
      clinch: 'クリンチ',
    },
    positionNote: '試合時間15分あたりの分数。線は平均です。',
    strikes: '有効打が当たる場所',
    target: { head: '頭部', body: 'ボディ', leg: '脚' },
    average: (value) => `平均：${value}`,
    alike: (name) => `${name}に似た戦い方をするのは誰？`,
    closestStar: (name) => `スター選手で最も近いのは${name}`,
    closest: (name) => `最も近いのは${name}`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a: string, b: string) => `${a} vs. ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division: string, a: number, b: number) =>
      `${division} · 当サイトのランキング${a}位 vs. ${b}位`,
    /** Under a name: "No. 3 at Lightweight", "Not ranked at Lightweight", "Not ranked". */
    place: (rank: number | null, division: string | null) =>
      `${division ?? ''}${rank ? `${rank}位` : 'ランク外'}`,
    compareOthers: '別の2人を比較',
    favors: '当サイトのEloが有利と見るのは',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name: string, elo: number) => `<sr>の勝利確率：</sr>${name}、Elo ${elo}`,
  },
  namedFighters: {
    title: () => 'この記事に登場する選手',
    ranked: (rank: number, division: string, champion: boolean) =>
      `${champion ? 'UFC王者。' : ''}当サイトのランキングで${division}${rank}位`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: '戦績と全試合',
  },
  reignList: {
    /** Column headers. */
    years: '年数',
    bestElo: '最高Elo',
    widestLead: '最大リード',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: '直近のタイトルマッチ：',
    /** What a screen reader calls the list. */
    label: (division: string) => `${division}：歴代の1位`,
    yearCount: (years: number) => `${years}年`,
    points: (points: number) => `${points}ポイント`,
    /** A badge on three years or more as our No. 1; short. */
    era: '時代',
    /** The years of a spell as our No. 1, in words. */
    span: (from: number, to: number) => (from === to ? `${from}年` : `${from}〜${to}年`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name: string, span: string) => `${name}（${span}）の各年を表示`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name: string, span: string) => `${name}、${span}、年ごと`,
    year: '年',
    elo: 'Elo',
    lead: '当サイトの2位との差',
    endOf: (year: number) => `${year}年末`,
    noTitleFight: 'タイトルマッチはまだなし',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: '同じ選手',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: '試合を読み込み中',
    fighters: '選手を読み込み中',
  },
  sideBySide: {
    title: 'データ比較',
    intro: (a: string, b: string) =>
      `左が${a}、右が${b}です。優劣のある項目では、良いほうの数字をライム色で示しています。`,
    /** A fact we don't have. */
    unknown: '不明',
    /** The name of a group of rows, and of its first row. */
    ourElo: '当サイトのElo',
    ufcRanking: 'UFCランキング',
    ufcRankingHint: '参考です。当サイトのEloには一切使っていません。',
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'ランク外',
    record: '戦績',
    proRecord: 'プロ戦績',
    body: '体格',
    bodyNote: 'ここに優劣はありません',
    averageNote: '当サイトにあるUFC、Contender Series、Road to UFCの試合',
    landed: '1分あたりの有効打ヒット数',
    moreIsBetter: '多いほど良い',
    absorbed: '1分あたりの有効打被弾数',
    fewerIsBetter: '少ないほど良い',
    accuracy: '有効打の命中率',
    ofThrown: '放った打撃のうち',
    takedowns: '15分あたりのテイクダウン数',
    control: 'コントロール時間',
    ofFight: '試合時間のうち',
  },
  sourcesBox: {
    title: '情報源',
  },
};
