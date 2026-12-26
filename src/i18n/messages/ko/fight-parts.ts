import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('ko');
const list = (items: readonly string[]) => items.join(', ');

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: '우리 Elo',
    ourAiJudge: '우리 AI 저지',
    latestFights: '최근 경기',
    round: (round) => `${round}라운드`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round) => `R${round}`,
    percent: (value) => `${value}%`,
    /** A fighter's place in our ranking of a division: "라이트급 3위". */
    rankAt: (rank, division) => `${division} ${rank}위`,
    /** A part of a whole: "7 중 3" takedowns, "5:00 중 1:20" on the ground. */
    of: (part, whole) => `${whole} 중 ${part}`,
    /** The link that opens the rest of a list. */
    showOther: (count) => `나머지 모두 보기 (${count})`,
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: '서브미션',
      decision: '판정',
      dq: '실격',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: '머리 타격',
      body: '바디 타격',
      leg: '다리 타격',
      takedowns: '테이크다운',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division) => `${division} 전체 랭킹`,
    all: '전체',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (points) => `1위가 <b>${points}</b>점 앞서 있음`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: '경기',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: '판정',
  },
  eventList: {
    byYear: '연도별 대회',
  },
  fightElo: {
    title: '우리 Elo에 미친 영향',
    /** `<link>` wraps the words that link to the page about the method. */
    intro:
      '예상 밖의 결과일수록 숫자가 크게 움직이고, 확실한 승리도 마찬가지예요. <link>계산 방식 보기</link>',
    /** The Elo before and after the fight. */
    fromTo: (before, after) => `${before} → ${after}`,
    wholeNight: '그날 밤에 경기를 한 번 넘게 치렀기 때문에, 이건 그날 전체의 변화예요.',
  },
  fightList: {
    /** The top line of a fight: "라이트급 타이틀전. 2라운드 서브미션". */
    heading: (division, isTitle, how) => `${division}${isTitle ? ' 타이틀전' : ''}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event, day) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card) => `우리 AI 저지: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: '다른 승자',
  },
  fightResults: {
    official: '공식 결과',
    wins: (name) => `${name} 승리`,
    /** How it ended, with the judges' totals when there are any: "만장일치 판정: 30–27, 29–28, 29–28". */
    ended: (how, totals) => (totals ? `${how}: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: '경기가 끝난 시점의 우리 AI 저지',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent, close) => `가장 팽팽했던 라운드: 확신도 ${close ? '겨우 ' : ''}${percent}%`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name, percent, judgesHad) =>
      `${name}, 확신도 ${percent}%${judgesHad ? `. 저지 다수는 ${judgesHad}의 라운드로 채점` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: '스탯',
    significant: '유효타',
    knockdowns: '넉다운',
    submissionAttempts: '서브미션 시도',
    control: '컨트롤 타임',
    groundTime: '그라운드에 있던 시간',
  },
  groupIndex: {
    intro: '이 사이트에 있는 선수 수와 함께 보여드려요.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: '모든 국가',
    allTeams: '모든 팀',
    /** A big value: the place in our table of countries or teams. */
    place: (place) => `${place}위`,
    /** The label under the place: "3위" + "오늘의 국가 순위, 40점". */
    countryToday: (points) => `오늘의 국가 순위, ${points}점`,
    teamToday: (points) => `오늘의 팀 순위, ${points}점`,
    /** The label under a percentage. */
    fightsWon: '이긴 경기의 비율',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws) => `승–패${draws ? '–무' : ''}`,
    /** The label under the record in title fights. */
    titleFights: '타이틀전 전적',
    /** The label under a number of fighters. */
    inTop: (top) => `체급별 우리 톱 ${top}에 든 선수`,
    amongBest: (men, women) => `역대 최고의 남성 ${men}명과 여성 ${women}명에 든 선수`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: () => '이 사이트에 있는 선수',
    recordNote:
      '전적은 선수가 여기서 훈련한 게 확인된 경기만 세요. 다른 숫자는 선수마다 가장 최근에 등록된 팀을 기준으로 해요.',
    noRecordNote:
      '선수들이 어느 해에 여기서 훈련했는지 알 수 없어서 전적은 없어요. 목록은 선수마다 가장 최근에 등록된 팀을 기준으로 해요.',
    rankedToday: '오늘 랭킹에 있는 선수',
    /** `name` is the country or the team. */
    nobodyRanked: (name) => `지금 우리 랭킹에는 ${name} 소속 선수가 없어요.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through) =>
      `활동 중인 UFC 선수, 우리 Elo 순${through ? `. ${through}까지의 경기 반영` : ''}.`,
    bestEver: '역대 최고',
    everyone: '여기에 등록된 모든 선수',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team) =>
      `선수마다 경기 직후에 찍은 가장 높은 Elo 순이에요. 활동 중이든 아니든 모두 포함해요${team ? '. 그 경기가 이 체육관에 오기 전이나 떠난 뒤였더라도요' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count) => `남성 <count>(${number(count)})</count>`,
    women: (count) => `여성 <count>(${number(count)})</count>`,
    showTop: (count) => `상위 ${count}명 보기`,
    showAll: (count) => `${count}명 모두 보기`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event, day) => `${event} 직후, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name) => `${name}, 최근 경기부터`,
    none: '기록된 경기가 없어요.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name) => `${name} 상대 승리`,
      loss: (name) => `${name} 상대 패배`,
      draw: (name) => `${name} 상대 무승부`,
      no_contest: (name) => `${name} 상대 노 콘테스트`,
    },
    /** A badge on a title fight. */
    title: '타이틀',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: '우리 랭킹',
    ufcRanking: 'UFC 랭킹',
    lastFight: '마지막 경기',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: '마지막 경기, 최근 3년',
    notInTop: 'UFC 톱 15 밖',
  },
  roundPanel: {
    control: '컨트롤',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name, percent, factors) =>
      `${name === null ? '우리 AI 저지는 이 라운드를 <b>어느 선수에게도 주지 않았고</b>' : `우리 AI 저지는 이 라운드를 <b>${name}</b>에게 줬고`}, 확신도는 ${percent}%였어요.${factors.length > 0 ? ` 가장 크게 작용한 것: ${list(factors)}.` : ''}`,
    cutShort: '저지는 끝까지 간 라운드만 채점하기 때문에, 이 라운드는 채점이 없어요.',
    notScored:
      '우리 AI 저지는 이 라운드를 채점하지 않았어요. 스탯이 빠짐없이 있어야 하고, 지금 규정의 5분 라운드여야 해요.',
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: '분 단위로 보는 테이크다운 시도',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: '성공',
    stopped: '막힘',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed, tried) => `${tried}회 시도 중 ${landed}회 성공`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: '시도 없음',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time) => `경기가 ${time}에 끝남`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time, name, landed) => `${time} ${name}, ${landed ? '성공' : '막힘'}`,
    /** The same for screen readers. */
    attempt: (time, name, landed) => `${time}: ${name}, ${landed ? '성공' : '막힘'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: '동점',
    /** Column header: the name of the judge. */
    judge: '저지',
    total: '합계',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'AI 저지의 확신도',
  },
  teamFights: {
    title: '이 팀의 경기는 어땠나',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total, first, last, team) =>
      `${first}년부터 ${last}년까지 ${number(total)}경기예요. 선수가 ${team}에서 훈련한 게 확인된 경기만 셌어요.`,
    howTheyEnded: '어떻게 끝났나',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: '방식',
    won: '승',
    lost: '패',
    runsHigh:
      '모든 경기에서 소속 팀을 아는 건 아니에요. 유명한 선수일수록 팀을 아는 경우가 많은데, 그런 선수는 조금 더 자주 이겨요. 그래서 이 숫자는 실제보다 조금 높게 나와요. 두 체육관에서 훈련한 선수는 양쪽 모두에 들어가요.',
    biggestWins: '가장 큰 승리',
    byOpponentElo: '그날 밤 상대의 Elo 순이에요.',
    whoWonMost: '여기서 가장 많이 이긴 선수',
    whileHere: (team) => `커리어 전체가 아니라 ${team}에서 훈련하던 동안의 승패예요.`,
    showMore: (count) => `${count}경기 더 보기`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter, opponent) => `<b>${fighter}</b>, ${opponent} 상대 승리`,
      loss: (fighter, opponent) => `<b>${fighter}</b>, ${opponent} 상대 패배`,
      draw: (fighter, opponent) => `<b>${fighter}</b>, ${opponent} 상대 무승부`,
      no_contest: (fighter, opponent) => `<b>${fighter}</b> vs. ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how, event, isTitle, day) => `${how}. ${event}${isTitle ? ' (타이틀전)' : ''}, ${day}`,
  },
  teamHistory: {
    title: '연도별 소속 팀',
    intro: '연도를 아는 체육관만 보여드려요. 선수는 한 번에 여러 곳에서 훈련할 수도 있어요.',
    /** The tooltip of a bar: the gym and its years ("2019년부터", "2012~2015년"). */
    stay: (gym, years) => `${gym}, ${years}`,
    alsoListed: (gyms) => `연도 없이 등록된 곳: ${list(gyms)}.`,
  },
};
