import type { Messages } from '..';

/**
 * The particle after a word: Korean picks it by the last sound. A Korean word says which one it is; a name in
 * Latin letters doesn't (the spelling isn't the sound), so it gets both, "Jones은(는)", as Korean forms do.
 */
const particle = (word: string, closed: string, open: string) => {
  const last = word.charCodeAt(word.length - 1);
  if (last < 0xac00 || last > 0xd7a3) return `${closed}(${open})`;
  return (last - 0xac00) % 28 !== 0 ? closed : open;
};
/** The topic: "라이트급은", "Jones은(는)". */
const topic = (word: string) => `${word}${particle(word, '은', '는')}`;
/** The subject: "라이트급이", "Jones이(가)". */
const subject = (word: string) => `${word}${particle(word, '이', '가')}`;

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter. */
    ourElo: '우리 Elo',
    highestElo: '최고 Elo',
    ourRanking: '우리 랭킹',
    /** A place in a ranking. */
    rank: (rank) => `${rank}위`,
    /** A place in our ranking of a division: "라이트급 3위". */
    rankAt: (rank, division) => `${division} ${rank}위`,
    notRanked: '랭킹 밖',
    /** The label of a record in one promotion: "UFC 전적". */
    inPromotion: (promotion) => `${promotion} 전적`,
    born: '출생',
    height: '키',
    reach: '리치',
    stance: '스탠스',
    /** A reach, in inches. */
    inches: (inches) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole) => `${whole}%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: '판정',
      koTko: 'KO/TKO',
      submission: '서브미션',
      disqualification: '실격',
    },
    averageFight: '평균적인 한 경기에서',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: '우리 1위',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: '가장 최근 타이틀전',
    /** Between the two names of a matchup. */
    versus: 'vs.',
  },
  careerList: {
    /** Column headers. */
    opponent: '상대',
    howAndWhere: '결과와 대회',
    points: '점수',
    eloAfter: '경기 후 Elo',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo) => `그날 Elo ${elo}`,
    /** A badge on a title fight: keep it short. */
    title: '타이틀',
    /** A kind of decision as the domain names it ("스플릿 판정"), as the start of a line. */
    decision: (name) => name,
    /**
     * "서브미션, 2라운드, 3:41", "3라운드", "스플릿 판정". `method` is already in the reader's language,
     * `round` is null when the fight went the distance and `time` is the clock of the last round.
     */
    ending: (method, round, time) => {
      const when = round === null ? null : `${round}라운드${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event, day) => (event ? `${event}, ${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card) => `우리 AI 저지: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: '다른 승자',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name, teams) => `${name}의 당시 훈련 팀: ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before, after) => `<sr>, ${before}에서 </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "다음 경기 전까지 −12". */
    beforeNext: (change) => `다음 경기 전까지 ${change}`,
    /** Opens the reason for the points: "이유 +45". `<sr>` is only for screen readers. */
    why: (change, opponent) => `이유 ${change}<sr>, 상대 ${opponent}</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: '라운드별로 보기',
    seeFight: '경기 보기',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link, opponent, day) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: '첫 번째 선수',
    second: '두 번째 선수',
    submit: '비교하기',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: '윗줄: 우리 1위. 아랫줄: 가장 최근 타이틀전.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: { win: '승', loss: '패', draw: '무승부', noContest: '노 콘테스트' },
    /**
     * A shaded stretch of the chart: "라이트급 타이틀, 2024년 6월 1일~2025년 6월 28일", or "..., 2026년 5월 9일부터"
     * while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division, from, to) =>
      `${division} 타이틀, ${to ? `${from}~${to}` : `${from}부터`}`,
    chartIntro: '매 경기 직후의 우리 Elo예요. 점을 고르면 그날 밤을 볼 수 있어요.',
    mostWon: '가장 많이 얻은 점수',
    mostLost: '가장 많이 잃은 점수',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent, day) => `vs. ${opponent}, ${day}`,
    shaded:
      '음영: 타이틀전에서 이긴 날부터 그 체급에서 다른 선수가 타이틀전을 이길 때까지예요. 반납되거나 박탈된 벨트는 우리 데이터에 없어요.',
    bestWins: '최고의 승리',
    bestWinsIntro: (name) =>
      `${subject(name)} 이긴 가장 강한 상대들이에요. 그날 밤 상대의 Elo 순이에요.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how, day) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: '그날의 Elo',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws) => `전적<sr>, 승리가 먼저${draws ? ', 무승부가 마지막' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count) => `최근 ${count}경기`,
    teams: () => '팀',
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo, day) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: '분당 맞힌 유효타',
    ofThrown: (percent) => `시도한 유효타의 ${percent}%`,
    absorbed: '분당 허용한 유효타',
    takedowns: '15분당 테이크다운',
    ofTried: (percent) => `시도한 테이크다운의 ${percent}%`,
    /** Under a percentage: "45%" and then "상대를 컨트롤한 시간의 비율". */
    control: '상대를 컨트롤한 시간의 비율',
    intro: (minutes) =>
      `이 사이트에 있는 경기 ${minutes}분에서 나온 숫자예요. 유효타는 거리를 두고 맞힌 모든 타격에, 근접전과 그라운드에서 나온 강한 타격을 더한 거예요.`,
    endings: '경기가 어떻게 끝났나',
    /** Column headers. */
    method: '방식',
    won: '승',
    lost: '패',
    legend: '라임색: 승리. 테두리만: 패배. 이 사이트에 있는 경기만 셌어요.',
    agreement: (same, decisions) =>
      `판정 <b>${decisions}경기 중 ${same}경기</b>에서 우리 AI 저지가 공식 저지들과 같은 승자를 골랐어요.`,
  },
  fighterMap: {
    /** Follows "51%" and "상대를 컨트롤한 시간의 비율". */
    title: '그 컨트롤은 어디서 나오나',
    more: (name) => `${name}의 경기는 대부분의 선수보다 그라운드로 더 자주 가요.`,
    less: (name) => `${name}의 경기는 대부분의 선수보다 그라운드로 덜 가요.`,
    same: (name) => `${name}의 경기는 다른 선수들과 비슷한 만큼 그라운드로 가요.`,
    /** Times are written out: "7:39". */
    controls: (name, time, average) =>
      `15분 경기에서 ${topic(name)} ${time} 동안 상대를 컨트롤해요. 평균적인 선수는 ${average}예요.`,
    /** What a screen reader calls the three blocks. */
    places: '경기가 벌어지는 곳',
    percent: (share) => `${share}%`,
    /** One word each, under a percentage. */
    place: { distance: '거리전', clinch: '클린치', ground: '그라운드' },
    averagePlaces: (distance, clinch, ground) =>
      `평균적인 선수: 거리전 ${distance}%, 클린치 ${clinch}%, 그라운드 ${ground}%.`,
    byPosition: '포지션별 컨트롤 시간',
    position: {
      halfGuard: '하프 가드',
      back: '백',
      guard: '가드',
      side: '사이드 컨트롤',
      mount: '마운트',
      ground: '그 밖의 그라운드',
      clinch: '클린치',
    },
    positionNote: '경기 15분당 분 수예요. 선은 평균적인 선수를 나타내요.',
    strikes: '유효타가 들어가는 곳',
    target: { head: '머리', body: '바디', leg: '다리' },
    /** `value` is a time or a percentage. */
    average: (value) => `평균적인 선수: ${value}`,
    alike: (name) => `${name}처럼 싸우는 선수는 누구일까?`,
    closestStar: (name) => `스타 중에서는 ${subject(name)} 가장 가까워요`,
    closest: (name) => `${subject(name)} 가장 가까워요`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a, b) => `${a} vs. ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division, a, b) => `${division} · 우리 랭킹 ${a}위 vs. ${b}위`,
    /** Under a name: "라이트급 3위", "라이트급 랭킹 밖", "랭킹 밖". */
    place: (rank, division) => [division, rank ? `${rank}위` : '랭킹 밖'].filter(Boolean).join(' '),
    compareOthers: '다른 두 선수 비교하기',
    favors: '우리 Elo는 누구의 우세로 보나',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name, elo) => `<sr>확률, </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count) => (count === 1 ? '이 기사에 나오는 선수' : '이 기사에 나오는 선수들'),
    ranked: (rank, division, champion) =>
      `${champion ? 'UFC 챔피언. ' : ''}우리 랭킹 ${division} ${rank}위`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: '전적과 모든 경기',
  },
  reignList: {
    /** Column headers. */
    years: '기간',
    bestElo: '최고 Elo',
    widestLead: '가장 큰 격차',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: '가장 최근 타이틀전:',
    /** What a screen reader calls the list. */
    label: (division) => `${division}: 역대 1위`,
    yearCount: (years) => `${years}년`,
    points: (points) => `${points}점`,
    /** A badge on three years or more as our No. 1; short. */
    era: '시대',
    /** The years of a spell as our No. 1, in words. */
    span: (from, to) => (from === to ? `${from}년` : `${from}~${to}년`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name, span) => `${name}, ${span}: 해마다 보기`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name, span) => `${name}, ${span}, 연도별`,
    year: '연도',
    elo: 'Elo',
    lead: '우리 2위와의 격차',
    endOf: (year) => `${year}년 말`,
    noTitleFight: '아직 타이틀전 없음',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: '같은 선수',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: '경기를 불러오는 중',
    fighters: '선수를 불러오는 중',
  },
  sideBySide: {
    title: '신체 조건과 기록 비교',
    intro: (a, b) =>
      `왼쪽이 ${a}, 오른쪽이 ${b}예요. 어느 한쪽이 더 나은 항목에서는 더 나은 숫자가 라임색이에요.`,
    /** A fact we don't have. */
    unknown: '알 수 없음',
    /** The name of a group of rows, and of its first row. */
    ourElo: '우리 Elo',
    ufcRanking: 'UFC 랭킹',
    ufcRankingHint: '참고용이에요. 우리 Elo에는 전혀 들어가지 않아요.',
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: '랭킹 밖',
    record: '전적',
    proRecord: '프로 전적',
    body: '신체 조건',
    bodyNote: '여기서는 더 낫고 못한 게 없어요',
    averageNote: '이 사이트에 있는 UFC, Contender Series, Road to UFC 경기 기준',
    landed: '분당 맞힌 유효타',
    moreIsBetter: '많을수록 좋음',
    absorbed: '분당 허용한 유효타',
    fewerIsBetter: '적을수록 좋음',
    accuracy: '적중한 유효타의 비율',
    ofThrown: '시도한 유효타 기준',
    takedowns: '15분당 테이크다운',
    control: '컨트롤한 시간',
    ofFight: '경기 시간 기준',
  },
  sourcesBox: {
    title: '어떻게 알았나',
  },
};
