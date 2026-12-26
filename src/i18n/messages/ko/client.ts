import type { Messages } from '..';

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: '테마',
    system: '시스템',
    light: '라이트',
    dark: '다크',
    lightTheme: '라이트 테마',
    darkTheme: '다크 테마',
  },
  language: '언어',
  error: {
    kicker: '문제가 생겼어요',
    title: '스탠드업 선언',
    text: '이 페이지를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.',
    retry: '다시 시도',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak, when) => `최고점 ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right, name, points) =>
      `${right ? '정답' : '아쉽네요'}. ${name}의 최고점이 ${points}점 더 높았어요.`,
    sideBySide: '두 선수 나란히 보기',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name) => `${name}의 경기별 Elo. 왼쪽, 오른쪽 화살표 키로 한 경기씩 읽을 수 있어요.`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point) =>
      `${point.day}: 상대 ${point.opponent}, ${point.result}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "승 vs. Islam Makhachev". */
    versus: (result, opponent) => `${result} vs. ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo) => `그날 Elo ${elo}`,
    /** Next to the change of the night: "+12, Elo 1650으로". */
    toElo: (elo) => `→ Elo ${elo}`,
    roundByRound: '라운드별로 보기',
    /** The three below are the legend of the dots: keep them short. */
    won: '승',
    lostOrDrew: '패 또는 무',
    titleWon: '타이틀전 승',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: '보기',
    /** What a screen reader says of a button: "UFC, 12경기". */
    option: (label, count) => `${label}, ${count.toLocaleString('ko')}경기`,
  },
  roundExplorer: {
    choose: '라운드 선택',
    round: (number) => `${number}라운드`,
    /** The tab itself: as short as it gets. */
    tab: (number) => `R${number}`,
  },
  daily: {
    title: '이 선수는 누구일까요?',
    intro: '기회는 여섯 번. 라임색은 맞혔다는 뜻이에요. 화살표는 정답이 더 높은지 낮은지 알려줘요.',
    /** The title once it is over. */
    solved: (guesses) => `${guesses}번 만에 정답`,
    lost: (name) => `정답: ${name}`,
    /** What a screen reader says of the blurred drawing. */
    picture: '흐리게 처리한 오늘의 선수 그림',
    sharper: '한 번 추측할 때마다 그림이 선명해져요.',
    field: '선수 이름 입력',
    submit: '추측하기',
    left: (guesses) => `${guesses}번 남음`,
    unknown: (name) => `“${name}”(이)라는 이름의 선수는 없어요. 목록에서 골라 주세요.`,
    repeated: (name) => `${name}: 이미 시도한 선수예요.`,
    failed: '전송되지 않았어요. 다시 시도해 주세요.',
    /** The name of the list, for screen readers. */
    yourGuesses: '내 추측',
    guess: (number) => `${number}번째 추측`,
    /** Read aloud in a square: which way the answer is. */
    higher: '정답은 더 높아요',
    lower: '정답은 더 낮아요',
    right: '맞음',
    wrong: '틀림',
    seeFights: '모든 경기 보기',
    card: '공유용 카드예요. 이름은 드러나지 않아요.',
    share: '내 카드 공유하기',
    copied: '카드를 복사했어요',
    /** The first line of the shared card: "오늘의 선수, 2026년 12월 25일: 4/6". `score` is "4" or "X". */
    shared: (day, score) => `오늘의 선수, ${day}: ${score}/6`,
    next: (hours, minutes) => `다음 선수까지 ${hours}시간 ${minutes}분`,
    run: '내 기록',
    inARow: '연속 일수',
    solvedOf: '맞힌 횟수',
    ofPlayed: (solved, played) => `${played}번 중 ${solved}번`,
    best: '최고 기록',
    guesses: (count) => `${count}번`,
    note: '이 브라우저에만 저장돼요. 계정은 필요 없어요. 매일 미국 동부 시간 자정에 새 선수가 나와요.',
  },
  shareBar: {
    send: '친구에게 보내기',
    /** Stands in the button for two seconds after the link is copied. */
    copied: '링크를 복사했어요',
  },
};
