import type { Messages } from '..';

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName) => `${siteName} — 홈`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: '영상',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name) => `${name}의 그림`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: '승', label: '승리' },
    loss: { letter: '패', label: '패배' },
    draw: { letter: '무', label: '무승부' },
    no_contest: { letter: 'NC', label: '노 콘테스트' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count) => `최근 ${count}경기`,
    /** The same list for a screen reader. */
    label: (count) => `최근 ${count}경기, 최신순`,
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent) => `${opponent} 상대 승리`,
      loss: (opponent) => `${opponent} 상대 패배`,
      draw: (opponent) => `${opponent} 상대 무승부`,
      no_contest: (opponent) => `${opponent} 상대 노 콘테스트`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes) => `읽는 데 ${minutes}분`,
  },
  pagination: {
    label: '페이지 이동',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: '최신 글',
    older: '이전 글',
    pageOf: (page, pageCount) => `${pageCount}페이지 중 ${page}페이지`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: '이 페이지에서',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: '선수 찾기',
    submit: '검색',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: '불러오는 중',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name) => `우리 Elo로 본 ${name}의 확률`,
    chanceValue: (percent) => `${percent}%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: '이 결과가 반영된 비중',
    weightValue: (weight) => `100 중 ${weight}`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before, after) => `<before>${before}</before><word> → </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: '점선: 우리 Elo에 반영되는 경기가 2년 넘게 없었던 구간.',
  },
  fightTeams: {
    unknown: '당시 소속 팀은 알 수 없어요',
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams) =>
      `당시 훈련한 곳: ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? ` (그해 ${move === 'joined' ? '합류' : '떠남'})` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count) =>
      count === 1
        ? '사진을 바탕으로 AI로 만든 그림이에요.'
        : '사진들을 바탕으로 AI로 만든 그림들이에요.',
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division, from, to, titles) =>
      `${division}, ${from}~${to}년: 해마다 우리 1위, 시대 표시 포함${
        titles ? ', 그리고 같은 선수가 가장 최근 타이틀전도 이긴 상태였는지' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years) => `시대: ${years}년 이상 연속으로 우리 1위`,
      other: '1년 또는 2년 동안 우리 1위',
      sameTitle: '같은 선수가 가장 최근 타이틀전도 이긴 상태',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: '다른 선수가 이긴 상태',
      noTitle: '아직 타이틀전 없음',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: '최신',
    sections: '뉴스 섹션',
    stories: '기사',
    empty: {
      title: '아직 아무것도 없어요',
      text: '새 기사가 발행되면 바로 여기에 올라와요.',
    },
  },
};
