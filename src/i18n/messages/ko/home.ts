import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `${opponent} 상대 승리.`;
  return outcome === 'loss' ? `${opponent} 상대 패배.` : `${opponent} 상대 경기.`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: '첫 기사를 준비하고 있어요',
  /** A number as a share, in large type. */
  percent: (value) => `${value}%`,
  /** For search engines and shared links. */
  meta: {
    title: 'Elo로 본 UFC 랭킹, 그리고 라운드별로 채점한 모든 경기',
    description:
      'UFC 최고의 선수는 누구일까요? 체급별로 정리한 우리만의 Elo 랭킹, 그리고 공식 채점표와 우리 AI 저지의 채점을 나란히 놓은 라운드별 경기 기록.',
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: 'UFC <best>최고</best>의 선수는 누구일까?',
    text: '선수마다 숫자가 하나씩 있어요. 우리 Elo예요. 이기면 올라가요. 강한 상대를 이기면 더 많이 올라가요.',
    howItWorks: '이 숫자는 어떻게 계산하나',
    compare: '두 선수 비교하기',
    leaders: '체급 불문, 지금 최고의 선수들',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division, champion, form) => {
      const title = champion ? `${division} 챔피언` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed) => `파운드 포 파운드 톱 ${listed} 보기`,
  },
  moves: {
    title: (event) => `${event}에서 누가 움직였나`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline, day) => `${headline ? `${headline}. ` : ''}${day}에 얻거나 잃은 점수예요.`,
    climbs: '가장 많이 오른 선수',
    drops: '가장 많이 내려간 선수',
    /** Who gained points: the result, then how the fight ended (`ending`, like "스플릿 판정"). */
    climbed: (outcome, opponent, ending) => `${against(outcome, opponent)} ${ending}`,
    /** Who lost points: the result, then today's Elo and, in our top 15, the place in the division. */
    dropped: (outcome, opponent, elo, place) =>
      `${against(outcome, opponent)} 현재 ${elo}${place ? `, ${place.division} ${place.rank}위` : ''}`,
    seeAll: (fights) => `${fights}경기 모두 보기`,
  },
  eras: {
    kicker: '시대',
    title: '체급별로 누가 지배했나?',
    /** `reign` is how long, from the domain: "3년 연속 (2018~2020년)". */
    text: (fighter, division, reign) =>
      `매년 말 우리 Elo 1위와, 그때 가장 최근 타이틀전을 이긴 선수를 나란히 보여드려요. ${fighter}: ${division} 우리 1위, ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter, reign) => `${fighter}, ${reign}`,
    more: '시대 보기',
  },
  question: {
    kicker: '맞혀 보세요',
    title: '누구의 최고 Elo가 더 높았을까?',
    /** When a fighter reached the best number. It follows the number. */
    when: (event, day) => `${event} 직후, ${day}`,
  },
  upset: {
    kicker: '기록상 가장 큰 이변',
    title: (winner, loser, chance) =>
      `${winner}, ${loser}에게 승리. 우리 Elo가 승자에게 준 확률은 ${chance}%였어요.`,
    /** `ending` is how the fight ended, from the domain, with no period: "1라운드 KO/TKO". */
    text: (ending, event, day) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: '우리 AI 저지가 다르게 본 경기',
    text: 'AI 저지가 공식 저지들과 다른 승자를 본 최근 판정이에요.',
    eventDay: (event, day) => `${event}, ${day}`,
    roundByRound: '이 경기를 라운드별로 보기',
    also: '이 경기들도 다르게 봤어요',
    /** Both come from the domain: "Strickland, 스플릿 판정" and "Chimaev 48–47". */
    cards: (official, ai) => `공식: ${official}. 우리 AI 저지: ${ai ?? ''}.`,
    every: '모든 경기, 라운드별로',
  },
  divisions: {
    title: '체급별 최고의 선수',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay) =>
      `우리 순위예요. 참고용으로 ${officialDay ? `${officialDay} 기준 ` : ''}UFC 공식 랭킹에서의 순위도 함께 보여드려요.`,
    /** The name of the control that picks a division. */
    label: '체급',
    full: (division) => `${division} 전체 랭킹`,
  },
  peaks: {
    title: '역대 가장 높았던 Elo',
    text: '선수마다 가장 좋았던 숫자예요.',
    when: (event, day) => `${event} 직후, ${day}`,
    more: '모든 기록과 가장 큰 이변',
  },
  news: {
    title: '뉴스와 분석',
    all: '모든 기사',
  },
};
