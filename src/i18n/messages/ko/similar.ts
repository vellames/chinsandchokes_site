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
/** The subject: "라이트급이", "Jones이(가)". */
const subject = (word: string) => `${word}${particle(word, '이', '가')}`;

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name) => `${name}처럼 싸우는 선수는 누구일까?`,
    description: (name, other) =>
      `우리가 비교한 모든 선수 가운데 ${name}에게 가장 가까운 선수는 ${other}. 그라운드 시간, 컨트롤, 타격, 테이크다운을 나란히 보여드려요.`,
  },
  kicker: (name) => `${name}처럼 싸우는 선수는 누구일까?`,
  title: {
    star: (name) => `스타 중에서는 ${subject(name)} 가장 가까워요`,
    /** When nobody with an Elo of 2200 can be compared. */
    anyone: (name) => `${subject(name)} 가장 가까워요`,
  },
  /** Two lines of a small block: this one, then "99.3%". */
  closerThan: '이 비율의 선수들보다 가까움',
  /** `share` is written out ("99.3%"). */
  men: (other, name, share) =>
    `${other}의 스타일은 우리가 비교한 남성 선수의 ${share}보다 ${name}의 스타일에 더 가까워요.`,
  women: (other, name, share) =>
    `${other}의 스타일은 우리가 비교한 여성 선수의 ${share}보다 ${name}의 스타일에 더 가까워요.`,
  notQuality: '얼마나 잘하느냐가 아니라 어떻게 싸우느냐에 관한 숫자예요.',
  percent: (share) => `${share}%`,
  habits: {
    title: '일곱 가지 습관, 나란히',
    intro: '줄마다 우리가 비교한 모든 선수 중 가장 낮은 값에서 가장 높은 값까지 이어져요.',
    biggest: '가장 큰 차이',
    /** Read aloud in place of the line. */
    both: (a, one, b, other) => `${a}: ${one}. ${b}: ${other}.`,
  },
  habit: {
    ground: '그라운드에 있던 시간',
    control: '컨트롤한 시간',
    taken: '허용한 타격',
    takedowns: '테이크다운 시도',
    submissions: '서브미션 시도',
    head: '머리로 향한 타격의 비율',
    landed: '적중한 타격',
  },
  list: {
    stars: '그다음으로 가까운 선수',
    everyone: '모든 선수 중 가장 가까운 선수',
    /** The two lists. */
    label: '누구와 비교할까',
    elo: (elo) => `Elo ${elo} 이상`,
    all: '모든 선수',
    none: 'Elo가 이만큼 높은 선수 중에는 더 비교할 선수가 없어요. 모든 선수 목록을 보세요.',
  },
  /** Under a name in the list: what sets that fighter apart the most. */
  more: {
    distance: '거리전 시간이 더 김',
    clinch: '클린치 시간이 더 김',
    ground: '그라운드 시간이 더 김',
    head: '머리에 맞힌 타격의 비율이 더 높음',
    body: '바디에 맞힌 타격의 비율이 더 높음',
    leg: '다리에 맞힌 타격의 비율이 더 높음',
    control: '컨트롤한 시간이 더 김',
    controlled: '컨트롤당한 시간이 더 김',
    landed: '타격을 더 많이 맞힘',
    taken: '타격을 더 많이 허용함',
    takedowns: '테이크다운 시도가 더 많음',
    submissions: '서브미션 시도가 더 많음',
    knockdowns: '넉다운이 더 많음',
  },
  less: {
    distance: '거리전 시간이 더 짧음',
    clinch: '클린치 시간이 더 짧음',
    ground: '그라운드 시간이 더 짧음',
    head: '머리에 맞힌 타격의 비율이 더 낮음',
    body: '바디에 맞힌 타격의 비율이 더 낮음',
    leg: '다리에 맞힌 타격의 비율이 더 낮음',
    control: '컨트롤한 시간이 더 짧음',
    controlled: '컨트롤당한 시간이 더 짧음',
    landed: '타격을 더 적게 맞힘',
    taken: '타격을 더 적게 허용함',
    takedowns: '테이크다운 시도가 더 적음',
    submissions: '서브미션 시도가 더 적음',
    knockdowns: '넉다운이 더 적음',
  },
  about: {
    title: (name) => `${name}의 경우는?`,
    text: (name, share) =>
      `비교한 선수의 ${share}보다 가까워요. ${name}의 가장 다른 점은 여기예요:`,
  },
  note: '이 사이트에 있는 경기 중 포지션별 시간을 잰 라운드에서 나온 숫자예요. 6경기, 40분 이상인 선수가 대상이에요. 타격, 테이크다운, 서브미션은 15분당 수치예요.',
};
