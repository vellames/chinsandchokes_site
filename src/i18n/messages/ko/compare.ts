import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'UFC 선수 두 명 비교하기',
    description:
      '아무 선수나 두 명을 골라 보세요. 우리 Elo가 누구의 우세로 보는지, 나란히 놓은 숫자, 그리고 둘 다 싸워 본 상대까지.',
  },
  title: '두 선수 비교하기',
  intro:
    '우리 Elo가 누구의 우세로 보는지, 나란히 놓은 숫자, 그리고 둘 다 싸워 본 상대와의 결과를 볼 수 있어요.',
  same: '같은 선수를 두 번 골랐어요. 한쪽은 다른 선수로 바꿔 주세요.',
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name) => `어느 “${name}”인가요?`,
  none: (name) => `“${name}”에 맞는 선수가 없어요. 철자를 확인하거나 성만 입력해 보세요.`,
  /** Under a list of choices that was cut. */
  notListed: '목록에 없나요? 전체 이름을 입력해 주세요.',
  topTwo: '우리 1위 대 우리 2위',
  versus: (a, b) => `${a} vs. ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a, b, favored) =>
        `${a} vs. ${b}: ${favored ? '우리 Elo는 누구의 우세로 볼까' : '나란히 비교'}`,
      description: (a, b) =>
        `${a} vs. ${b} 나란히 비교: Elo, 전적, 리치, 타격, 테이크다운, 그리고 둘 다 싸워 본 상대.`,
    },
    /** The text that goes with a shared link. */
    share: (a, b, favored) => `${a} vs. ${b}${favored ? ': 누가 이길까?' : ', 나란히 비교'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: '이 페이지에서',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: '신체·기록 비교',
      /** Also the title of the section when they met once. */
      meetings: '이미 맞붙은 적 있음',
      shared: '공통 상대',
      latest: '최근 경기',
      careers: '연도별 Elo',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times) => `이미 ${times}번 맞붙었음`,
    eventDay: (event, day) => `${event}, ${day}`,
    gaps: {
      title: '가장 크게 다른 점',
      text: '아래 숫자들 가운데 두 선수의 차이가 가장 큰 항목이에요.',
    },
    shared: {
      title: (opponents) => `공통 상대 ${opponents}명`,
      /** A column header: the opponent both fought. */
      against: '상대',
    },
    careers: {
      title: '우리 Elo로 본 두 커리어',
      text: '매 경기 직후의 우리 Elo예요.',
      /** The name of the chart, for screen readers. */
      chart: (a, b) => `${a}, ${b}의 경기별 Elo`,
    },
    chanceNote:
      '확률은 우리 Elo에서만 나와요. 누가 누구를 어떻게 이겼는지만 보는 숫자예요. 스타일, 부상, 나이, 급하게 잡힌 경기 같은 건 전혀 몰라요. 2021년 이후 경기로 검증했을 때, 우리가 60%에서 70%를 준 우세한 쪽은 66%의 경기에서 이겼어요. 베팅 조언이 아니에요.',
  },
};
