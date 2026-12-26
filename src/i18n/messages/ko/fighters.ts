import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: '선수: 전적, 스탯, 모든 경기',
    description:
      'UFC에서 싸운 선수라면 누구든 찾아보세요. 프로 전적, 스탯, 그리고 라운드별로 보는 모든 경기.',
  },
  title: '선수',
  intro:
    'UFC, Contender Series, Road to UFC에서 싸운 모든 선수예요. 이름을 열면 전적과 숫자, 경기 하나하나를 볼 수 있어요.',
  search: '선수 이름',
  submit: '검색',
  /** The name of the row of letters, for screen readers. */
  letters: '이름의 첫 글자',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total, name, letter) =>
    `${name ? `“${name}” 검색 결과: ` : ''}${letter ? `${letter.toUpperCase()}로 시작하는 선수: ` : ''}${total.toLocaleString('ko')}명`,
  none: '맞는 선수가 없어요. 철자를 확인하거나 성만 입력해 보세요.',
  /** The links to the page before and the page after. */
  previous: '이전',
  next: '다음',
};
