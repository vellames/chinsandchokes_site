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

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'UFC 랭킹 타임머신: 1993년 이후 어느 날짜든',
    description:
      '날짜와 체급을 골라 보세요. 그날까지의 결과만 가지고 우리 Elo에서 누가 정상에 있었는지, 그리고 지금은 어디에 있는지 보여드려요.',
  },
  empty: '타임머신은 첫 데이터를 불러온 뒤에 움직여요.',
  kicker: (division) => `타임머신 · ${division}`,
  /** `day` is written out: "2020년 7월 9일". */
  title: (day) => `${day}의 랭킹`,
  lead: (first, points, second) =>
    points === 0
      ? `정상에는 ${first}, ${second} 두 선수가 같은 Elo로 있었어요.`
      : `${subject(first)} 1위였고, ${second}보다 ${points}점 앞서 있었어요.`,
  alone: (first) => `목록에는 ${first} 한 명뿐이었어요.`,
  /** `names` is a ready list: "Gaethje, Oliveira, Makhachev". */
  future: (names, count) =>
    count === 1
      ? `그 뒤에는 훗날 1위가 되는 선수가 있었어요: ${names}.`
      : `그 뒤에는 훗날 1위가 되는 선수들이 있었어요: ${names}.`,
  /** The day asked is outside the ones we have. */
  moved: (first, last) =>
    `우리 경기 기록은 ${first}부터 ${last}까지예요. 이 날짜가 우리가 가진 가장 가까운 날이에요.`,
  bar: {
    title: '이 날짜의 우리 1위, 연도별',
    run: (name, from, to) => (from === to ? `${name}, ${from}년` : `${name}, ${from}~${to}년`),
  },
  days: {
    /** The label of the links and the form, for screen readers. */
    label: '날짜 고르기',
    before: '한 달 전',
    after: '한 달 뒤',
    any: '내 생일이든, 어느 날이든',
    go: '이동',
  },
  divisions: '체급',
  list: {
    title: (division) => `${division}, 그날`,
    columns: '그날의 Elo, 그리고 오늘의 순위',
    none: '그날 전 18개월 동안 이 체급에서 경기를 치른 선수가 없어요.',
    rank: (rank) => `${rank}위`,
    /** How many places since that day; 0 is the same place. */
    moved: (places) =>
      places === 0 ? '같은 순위' : places > 0 ? `${places}계단 상승` : `${-places}계단 하락`,
    retired: '은퇴',
    unranked: '랭킹 밖',
    lastFought: (month) => `마지막 경기 ${month}`,
  },
  note: (ranked) =>
    `마지막 열은 각 선수가 오늘 우리 랭킹에서 어디에 있는지예요. 목록은 그날 전 18개월 안에 경기를 치른 선수를, 그때까지 알려진 결과만 가지고 셌어요. 이 체급에서는 ${ranked}명이에요.`,
};
