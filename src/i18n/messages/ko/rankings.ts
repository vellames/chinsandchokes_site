import type { Messages } from '..';

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'Elo로 본 UFC 랭킹: 파운드 포 파운드와 모든 체급',
    description:
      '진짜 최고는 누구일까요? 1993년 이후의 모든 결과로 계산한 우리만의 UFC 랭킹. 파운드 포 파운드와 모든 체급이 있어요.',
  },
  empty: { title: '랭킹을 준비하고 있어요', text: '첫 목록이 곧 여기에 올라와요.' },
  title: '랭킹',
  intro:
    '여기서는 아무도 투표하지 않아요. 우리 숫자는 결과에서만 나와요. 누가 누구를 어떻게 이겼는지예요.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day) => `${day}까지의 경기 반영`,
  howEloWorks: '우리 Elo는 어떻게 계산하나',
  /** The label of the links that jump to a part of the page. */
  onThisPage: '이 페이지에서',
  poundForPound: {
    title: '파운드 포 파운드',
    text: '체중과 상관없이 최고의 선수들이에요. 남성과 여성은 맞붙지 않기 때문에 목록이 따로 있어요.',
    /** The label of the two buttons that pick the list. */
    list: '목록',
    men: '남성',
    women: '여성',
    /** `name` is the list: "남성 파운드 포 파운드". */
    seeAll: (fighters, name) => `${fighters}명 모두 보기: ${name}`,
  },
  divisions: {
    men: '남성 체급',
    women: '여성 체급',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top, day) =>
      `체급마다 톱 ${top}까지 보여드려요. 이름 아래에는 ${day} 기준 UFC 공식 랭킹에서의 순위가 있어요. 참고용일 뿐이에요.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: '다른 랭킹',
    leagues: { title: 'UFC 너머', note: 'PFL, KSW, Oktagon, Rizin의 최고 선수들.' },
    countries: { title: '국가별', note: '어느 나라에 최고의 선수들이 있는지, 오늘과 역대.' },
    teams: { title: '팀별', note: '지금 최고의 체육관과 거기서 훈련하는 선수들.' },
    eras: {
      title: '체급별로 누가 지배했나',
      note: '매년 말 우리 1위, 그리고 그 옆에 타이틀전.',
    },
    timeMachine: {
      title: '어느 날짜든 그날의 랭킹',
      note: '1993년 이후의 날짜를 골라 그날 누가 정상에 있었는지 보세요.',
    },
  },
  elo: {
    text: '이기면 숫자가 올라가요. 강한 상대를 이기면 더 많이 올라가요. 어떻게 이겼는지도 반영되고, 얼마나 오래 쉬었는지도 반영돼요.',
    link: '전체 설명 읽기',
  },
  list: {
    /** `name` is the list: "라이트급", "남성 파운드 포 파운드". */
    metaTitle: (name) => `Elo로 본 UFC ${name} 랭킹`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names, more) =>
      `결과만으로 만든 우리만의 랭킹: ${names.join(', ')} 외 ${more}명.`,
    all: '모든 랭킹',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters, day) =>
      `선수 ${fighters}명, 우리 Elo 순이에요. ${day}까지의 경기를 반영했어요. <link>계산 방식 보기</link>`,
    /** The label of the links to every other list. */
    lists: '랭킹',
    official: (day) =>
      `UFC 랭킹은 UFC가 ${day}에 발표한 것이에요. 참고용으로 보여드리는 것이고, 우리 숫자는 바꾸지 않아요.`,
  },
};
