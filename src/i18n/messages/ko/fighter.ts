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
/** The topic: "라이트급은", "Jones은(는)". */
const topic = (word: string) => `${word}${particle(word, '은', '는')}`;

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name) => `${name}: 전적, 스탯, 모든 경기`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name, record, fights) =>
      `${name}${record ? `: 프로 전적 ${record}` : ''}. ${fights}경기를 라운드별로, 공식 채점표와 우리 AI 저지의 채점까지 함께 보여드려요.`,
  },
  /** The main button. */
  compare: '다른 선수와 비교하기',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: '연도별 Elo',
    numbers: '스탯',
    teams: '팀',
  },
  /** A chip and the title of its section. */
  everyFight: '모든 경기',
  /** A chip and the title of its section. */
  keepExploring: '더 둘러보기',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: '경기마다 우리 Elo에서 얼마의 값어치였는지 보여드려요. “이유”를 열면 점수가 어디서 나왔는지 볼 수 있어요. “다음 경기 전까지”는 경기와 경기 사이에 숫자가 어떻게 움직였는지예요. 예전 상대가 이기면 그 상대와의 경기가 더 크게 반영되고, 지면 더 작게 반영돼요.',
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      '다른 단체에서 치른 경기도 여기 있어요. 우리 Elo에서는 UFC 경기의 41% 비중으로 반영되고, “다음 경기 전까지”와 신인이 들어올 때 가지고 오는 숫자에 나타나요.',
    older: (fights) => `이전 경기 ${fights}개 더 보기`,
    note: '점수와 경기 후 Elo는 그날 밤까지 일어난 일만 써요. 같은 날의 다른 결과도 반영되기 때문에, 가끔은 이기고도 몇 점을 잃어요. 노 콘테스트와 실격은 반영되지 않아요. 옛 토너먼트는 하룻밤에 여러 경기를 치렀는데, 그날 전체의 변화는 마지막 경기에 적혀 있어요.',
  },
  stories: (name) => `${name} 관련 기사`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name, rival) => `${name} vs. ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival, rank) =>
        `오늘 우리 Elo가 누구의 우세로 보는지. ${topic(rival)} 우리 ${rank}위예요.`,
    },
    ranking: {
      title: (division) => `${division} 랭킹`,
      note: (fighters) => `선수 ${fighters}명 전원, 우리 Elo 순.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division) => `${division}의 시대`,
      note: '매년 말 우리 1위, 그리고 그 옆에 타이틀전.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place) => `역대 최고 Elo ${place}위`,
      note: '최고 기록과 가장 큰 이변을 보세요.',
    },
    disagreed: {
      title: '우리 AI 저지가 다르게 본 경기',
      note: (decisions) => `승자가 달랐던 판정 ${decisions}경기.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: '종합격투기 선수',
    height: (inches) => `${inches} in`,
  },
};
