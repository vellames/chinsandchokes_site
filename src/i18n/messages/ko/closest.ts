import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: '역대 가장 팽팽했던 UFC 판정',
    description:
      '저지들의 채점이 가장 많은 라운드에서 갈린 판정들. 저지마다 누구를 승자로 봤는지 라운드별로 보여드려요.',
  },
  title: '역대 가장 팽팽했던 판정',
  /** `alike` fights had `split` of their `rounds` rounds split. `split` equals `rounds` when it was all of them. */
  intro: (alike, split, rounds) => {
    const which = split === rounds ? `${rounds}개 라운드 전부` : `${rounds}개 라운드 중 ${split}개`;
    return alike === 1
      ? `우리 데이터에서 ${which}에 걸쳐 저지들의 채점이 갈린 경기는 단 하나예요.`
      : `우리 데이터에서 ${which}에 걸쳐 저지들의 채점이 갈린 경기는 ${alike}경기예요. 그중 우리 AI 저지가 가장 확신하지 못한 경기가 이 경기예요.`;
  },
  empty: '첫 데이터를 불러온 뒤에 가장 팽팽했던 판정이 여기에 나와요.',
  /** `result` is a phrase from the domain with no period: "Cannonier, 스플릿 판정". */
  where: (result, event, day) => `${result}. ${event}, ${day}.`,
  /** The name of the table of the rounds, for screen readers. */
  rounds: '라운드별 승자',
  roundByRound: '라운드별로 보기',
  list: {
    rest: '나머지 목록',
    titles: '가장 팽팽했던 타이틀전',
    /** `name` is a division or a year. */
    of: (name) => `가장 팽팽했던 판정: ${name}`,
    /** The label of the row of chips, for screen readers. */
    filter: '경기 고르기',
    all: '모든 경기',
    titleFights: '타이틀전',
    byDivision: '체급별',
    byYear: '연도별',
    split: (split, rounds) => `${rounds}개 중 ${split}개`,
    /** Under the number above. */
    splitNote: '저지 채점이 갈린 라운드',
    sure: (percent) => `${percent}%`,
    /** Under the number above. */
    sureNote: '우리 AI 저지의 확신도',
    none: '모든 채점표가 우리 데이터에 있는 경기 중에는 그런 경기가 없어요.',
  },
  note: (total) =>
    `모든 저지의 라운드별 채점과 우리 AI 저지의 채점이 다 있는 판정 ${total.toLocaleString('ko')}경기에서 골랐어요. 저지들이 서로 다른 승자를 고른 라운드가 많은 순서로, 그다음은 우리 AI 저지가 덜 확신한 순서로 정렬했어요. 팽팽했다고 해서 잘못된 판정이라는 뜻은 아니에요.`,
};
