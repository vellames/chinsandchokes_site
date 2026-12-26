import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: '오늘의 선수: UFC 선수 맞히기',
    description:
      '매일 새로운 선수를 여섯 번 안에 맞혀 보세요. 추측할 때마다 무엇이 맞았는지, 어느 쪽으로 가야 하는지 알려드려요.',
  },
  empty: '첫 번째 오늘의 선수는 첫 데이터를 불러온 뒤에 나와요.',
  /** Over the title. `day` is written out: "2026년 12월 25일". */
  kicker: (day) => `오늘의 선수 · ${day}`,
  /** What a guess is compared by: labels of a small square, keep them short. */
  traits: {
    division: '체급',
    country: '국가',
    stance: '스탠스',
    born: '출생',
    /** `promotion` is "UFC". */
    debut: (promotion) => `${promotion} 데뷔`,
    best: '최고 Elo',
  },
  /** Under the answer. */
  facts: (wins, fights, promotion, best) =>
    `${promotion} ${fights}경기 ${wins}승.${best === null ? '' : ` 최고 Elo: ${best}.`}`,
  /** On the home page. */
  teaser: {
    title: '이 선수는 누구일까요?',
    text: '하루에 한 명, 기회는 여섯 번. 추측할 때마다 그림이 선명해져요.',
    action: '오늘의 문제 풀기',
  },
};
