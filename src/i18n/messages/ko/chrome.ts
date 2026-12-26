import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: '타격부터 그래플링까지',
  description:
    '모든 UFC 선수의 Elo, 모든 라운드를 채점하는 AI 저지, 그리고 꼭 알아야 할 격투기 뉴스.',
  skipToContent: '본문으로 건너뛰기',
  header: {
    sections: '섹션',
    rankings: '랭킹',
    fighters: '선수',
    compare: '비교',
    aiJudge: 'AI 저지',
    news: '뉴스',
    records: '기록',
    eras: '시대',
    findFighter: '선수 찾기',
  },
  footer: {
    theme: '테마',
    explore: '둘러보기',
    follow: '팔로우',
    rss: 'RSS 피드',
    links: {
      rankings: 'Elo 랭킹',
      leagues: 'PFL, KSW, Oktagon, Rizin 랭킹',
      elo: '우리 Elo는 어떻게 계산하나',
      countries: '국가별 랭킹',
      teams: '팀별 랭킹',
      records: '최고 기록과 가장 큰 이변',
      numbers: '경기는 어떻게 끝나나, 우리 Elo 검증',
      eras: '체급별로 누가 지배했나',
      fighters: '모든 선수',
      compare: '두 선수 비교하기',
      fights: '라운드별로 보는 경기',
      judge: '우리 AI 저지는 어떻게 채점하나',
      judges: '숫자로 보는 UFC 저지',
      closest: '역대 가장 팽팽했던 판정',
      timeMachine: '어느 날짜든 그날의 랭킹',
      path: '두 선수를 잇는 길',
      daily: '오늘의 선수',
      news: '뉴스와 분석',
    },
  },
  notFound: {
    title: '탭아웃',
    text: '없는 페이지이거나, 기사가 내려갔어요.',
    home: '첫 화면으로 돌아가기',
  },
};
