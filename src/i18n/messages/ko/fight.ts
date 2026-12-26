import type { Messages } from '..';

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup) => `${matchup} 채점표, 라운드별로`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline, dek, event, day) => `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event, division, isTitle, day) =>
    `<event>${event}</event> · ${isTitle ? `${division} 타이틀전` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: '오늘 다시 붙는다면 누가 이길까?',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: '한 줄 요약',
    scorecards: '채점표',
    elo: 'Elo 점수',
  },
  /** A chip and the title of its section. */
  roundByRound: '라운드별로 보기',
  /** A chip and the title of its section. */
  keepExploring: '더 둘러보기',
  strip: {
    title: '한 줄로 보는 경기',
    text: '막대는 우리 AI 저지가 그 라운드를 준 선수 쪽으로 기울어요. 길수록 더 확신했다는 뜻이에요.',
  },
  scorecards: {
    title: '채점표',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: '경기가 끝난 시점의 채점표',
  },
  wholeFight: '경기 전체',
  lesson: '다음에 눈여겨볼 것',
  stories: '두 선수가 함께 나오는 기사',
  more: (event) => `${event}의 다른 경기`,
  fullCard: '전체 대진 보기',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: '오늘 붙는다면',
      note: '우리 Elo가 누구의 우세로 보는지, 그리고 나란히 놓은 숫자.',
    },
    /** Under the name of each fighter. */
    fighter: '연도별 Elo, 모든 경기, 스탯.',
    ranking: {
      title: (division) => `${division} 랭킹`,
      note: (fighters) => `선수 ${fighters}명 전원, 우리 Elo 순.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division) => `${division}의 시대`,
      note: '매년 말 우리 1위, 그리고 그 옆에 타이틀전.',
    },
    disagreed: {
      title: '이런 판정 더 보기',
      note: '우리 AI 저지가 다른 승자를 본 모든 경기.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place) => `가장 큰 이변 ${place}위`,
      note: '우리 Elo가 가장 예상하지 못한 승리들을 보세요.',
    },
  },
};
