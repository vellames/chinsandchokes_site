import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('ko');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'UFC 밖에서는 누가 최고일까? PFL, KSW, Oktagon, Rizin 랭킹',
    description: 'PFL, KSW, Oktagon, Rizin을 체급별로 정리한 우리만의 랭킹. 결과만으로 만들었어요.',
  },
  empty: { title: '랭킹을 준비하고 있어요', text: '첫 목록이 곧 여기에 올라와요.' },
  /** The way back to the UFC rankings. */
  ufc: 'UFC 랭킹',
  title: 'UFC 너머',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day) =>
    `PFL, KSW, Oktagon, Rizin에서는 누가 최고일까요? 우리 UFC 랭킹과 같은 Elo로, 결과만 가지고 계산했어요. ${day}까지의 경기를 반영했어요.`,
  /** The label of the links to each promotion. */
  promotions: '단체',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent, fights, since) =>
    `${since}년 이후 ${number(fights)}경기 가운데 ${percent}%에서 우리 Elo가 우세로 본 선수가 이겼어요.`,
  /** The title of the list of leaders. */
  leaders: (name) => `${name} 체급별 1위`,
  seeAll: (name) => `${name} 랭킹 보기`,
  how: {
    title: '누가 목록에 드나',
    who: '선수는 그 단체에서 두 경기를 치렀어야 하고, 마지막 경기가 최근 18개월 안이어야 하며, 그 뒤에 다른 곳에서 치른 경기가 우리가 아는 한 없어야 해요. 체급은 그런 선수가 다섯 명 있어야 해요.',
    missing:
      '숫자는 지난 경기들로 테스트했고, 매번 그 경기 전에 일어난 일만 썼어요. 막 은퇴했거나 단체를 옮긴 선수가 아직 목록에 남아 있을 수 있어요.',
    link: '우리 Elo는 어떻게 계산하나',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name) => `Elo로 본 ${name} 랭킹`,
    metaDescription: (name, divisions) =>
      `${name}의 ${divisions}개 체급 최고 선수들을 우리 Elo로 정리했어요. 결과만으로 계산했고, 숫자마다 오차 범위를 함께 보여드려요.`,
    all: '모든 단체',
    title: (name) => `${name} 랭킹`,
    intro: (name, day) =>
      `체급별 우리 Elo 톱 10이에요. ${name} 경기뿐 아니라 우리가 아는 모든 프로 경기를 반영해요. ${day}까지의 경기를 반영했어요.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points) =>
      `Elo 아래의 숫자는 오차 범위예요. 세 번 중 두 번은 실제 실력이 그 안에 있을 거예요. 여기서는 보통 ±${points} 정도라서, 목록에서 이웃한 선수들은 우열을 가리기 어려울 만큼 가까운 경우가 많아요.`,
    note: '전적은 이 단체에서 치른 경기만 세요. UFC에서 싸운 적이 있는 선수의 페이지에는 마지막 UFC 경기 직후의 Elo가 나오기 때문에, 그 숫자는 다를 수 있어요.',
  },
  table: {
    fighter: '선수',
    elo: '우리 Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record, day) => `여기서 ${record}, 마지막 경기 ${day}`,
  },
};
