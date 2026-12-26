import type { Messages } from '..';

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `체급별 우리 톱 ${top}에 든 선수마다 점수를 받아요. 1위는 ${first}점, 2위는 ${second}점, 이렇게 내려가서 ${top}위는 1점이에요.`;

const through = (day: string | null) => (day ? ` ${day}까지의 경기를 반영했어요.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? ` ${names.join(', ')}${more ? ' 등' : ''}.` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: '모든 랭킹',
  empty: {
    title: '표를 준비하고 있어요',
    text: '첫 레이팅 업데이트가 끝나면 여기에 나와요.',
  },
  today: '오늘',
  /** After the number of a row. Must stay short. */
  points: '점',
  /** A few names in a row. */
  names: (names) => names.join(', '),
  countries: {
    meta: {
      title: '국가별 UFC 랭킹: 오늘과 역대',
      description:
        '어느 나라에 최고의 UFC 선수들이 있을까요? 모든 국가를 우리 Elo로 줄 세웠어요. 오늘 기준과 UFC 역사 전체 기준으로요.',
    },
    title: '국가별 랭킹',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day) =>
      `오늘, 그리고 역사를 통틀어 어느 나라에 최고의 UFC 선수들이 있는지 보여드려요. 국가를 열면 그 나라 선수들을 볼 수 있어요.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count, top, name, rank, division) =>
      `톱 ${top}에 ${count}명. 최고 순위: ${name}, ${division} ${rank}위`,
    ever: {
      title: '역대',
      text: (men, women) =>
        `UFC 역사상 최고의 남성 ${men}명과 여성 ${women}명 가운데 나라마다 몇 명이 있는지예요. 선수가 찍은 가장 높은 Elo가 기준이에요.`,
      /** After the number of a row. Must stay short. */
      unit: '명',
    },
    note: '잉글랜드, 스코틀랜드, 웨일스, 북아일랜드는 영국으로 합쳐서 세요. 우리 데이터가 항상 구분해 주지는 않기 때문이에요. 국가는 선수가 오늘 등록되어 있는 국가예요.',
    all: '모든 국가',
  },
  country: {
    metaTitle: (country) => `${country}: 최고의 UFC 선수들, 오늘과 역대`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country, names, more) =>
      `${country}의 UFC 선수들을 우리 Elo 순으로, 오늘 기준과 역대 기준으로 보여드려요.${withNames(names, more)}`,
  },
  teams: {
    meta: {
      title: '소속 UFC 선수로 줄 세운 MMA 팀 랭킹',
      description:
        '지금 어느 체육관에 최고의 UFC 선수들이 있을까요? 모든 팀을 우리 Elo로 줄 세웠고, 팀마다 페이지가 있어요.',
    },
    title: '팀별 랭킹',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day) =>
      `지금 어느 체육관에 최고의 UFC 선수들이 있는지 보여드려요. 팀을 열면 누가 거기서 훈련하는지 볼 수 있어요.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top, first, second, least) =>
      `${earns(top, first, second)} 여기에 오르려면 그런 선수가 적어도 ${least}명 있어야 해요.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count, top, names, more) =>
      `톱 ${top}에 ${count}명: ${names.join(', ')}${more > 0 ? ` 외 ${more}명` : ''}`,
    noAllTime:
      '역대 표는 없어요. 옛 경기 중에는 선수가 어디서 훈련했는지 모르는 경기가 많아서, 공정하지 않을 거예요. 팀을 열면 우리가 아는 경기들의 전적을 볼 수 있어요.',
    all: '선수가 세 명 이상인 모든 팀',
  },
  team: {
    metaTitle: (team) => `${team}: UFC 전적, 선수, 경기`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team, names, more) =>
      `${team}의 UFC 성적: 승패, 경기, 그리고 우리 Elo 순으로 본 선수들.${withNames(names, more)}`,
  },
};
