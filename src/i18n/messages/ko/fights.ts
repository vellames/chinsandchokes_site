import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('ko');

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since) => (since ? `${since}년 이후의 UFC 경기, 라운드별로` : 'UFC 경기, 라운드별로'),
    description: (since) =>
      `${since ? `${since}년 이후 ` : ''}모든 UFC 경기의 결과, 공식 채점표, 그리고 우리 AI 저지의 채점. 승부를 가른 라운드를 찾아보세요.`,
  },
  title: (since) => `${since}년 이후의 모든 UFC 경기, 라운드별로`,
  intro: '공식 채점표를 우리 AI 저지의 채점과 나란히 보고, 승부를 가른 라운드를 찾아보세요.',
  empty: {
    title: '경기 분석을 준비하고 있어요',
    text: '첫 대진이 곧 여기에 올라와요.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner, decisions) => `${number(decisions)}경기 중 ${number(sameWinner)}경기`,
    text: '우리 AI 저지가 공식 저지들과 같은 승자를 고른 판정.',
    /** `day` is the day of the latest event. */
    note: (day) =>
      `${day}까지의 UFC 대회 기준이에요. 이 채점표의 대부분은 AI 저지를 만들 때 이미 본 것들이에요.`,
  },
  disagreements: {
    title: 'AI 저지가 다른 승자를 본 경기',
    /** `<b>` wraps the result from the domain: "Strickland, 스플릿 판정". */
    official: (result) => `공식: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card) => `우리 AI 저지: <b>${card ?? ''}</b>`,
  },
  eventDay: (event, day) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: '경기 둘러보기',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total, name) => `${name ? `“${name}” 검색 결과: ` : ''}${number(total)}경기`,
    search: '선수 찾기',
    submit: '검색',
    filter: '경기 필터',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: '모든 경기',
      decisions: '판정까지 간 경기',
      finishes: '피니시',
      disagreed: 'AI 저지와 다른 결과',
    },
    /** `<link>` starts the search over. */
    none: (since) =>
      `${since}년 이후의 UFC 경기 중에 맞는 경기가 없어요. 철자를 확인하거나 <link>처음부터 다시</link> 찾아보세요.`,
  },
  events: {
    title: (year) => `${year}년 대회`,
    earlier: '이전 연도',
  },
  year: {
    meta: {
      title: (year) => `${year}년 UFC 대회: 결과와 채점표`,
      description: (events, year) =>
        `${year}년에 우리가 다룬 UFC, Contender Series, Road to UFC 대회 ${events}개 전부. 결과, 공식 채점표, 우리 AI 저지의 채점까지.`,
    },
    /** The link back to `/fights`. */
    back: '모든 경기',
    title: (year) => `${year}년 대회`,
    other: '다른 연도',
  },
  event: {
    meta: {
      title: (event) => `${event} 채점표, 라운드별로`,
      description: (fightCount, event, day) =>
        `${event} (${day})의 ${fightCount}경기 전부: 결과, 공식 채점표, 우리 AI 저지의 채점.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day, place) => `<link>모든 경기</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland, Yan vs. O'Malley". */
    disagreed: (matchups) => `우리 AI 저지가 다른 승자를 본 경기: ${matchups}.`,
  },
};
