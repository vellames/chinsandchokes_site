import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'Elo로 본 UFC 기록: 최고 기록과 가장 큰 이변',
    description: 'UFC 선수가 찍은 역대 가장 높은 Elo, 그리고 우리 Elo가 가장 예상하지 못한 승리들.',
  },
  title: 'Elo로 본 기록',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'UFC 선수가 찍은 역대 최고의 숫자들, 그리고 우리 Elo가 가장 예상하지 못한 승리들이에요. <link>우리 Elo는 어떻게 계산하나</link>',
  empty: '첫 레이팅 업데이트가 끝나면 기록이 여기에 나와요.',
  upsets: {
    title: '가장 큰 이변',
    text: '확률은 경기 직전에 우리 Elo가 승자에게 준 값이에요. 두 선수 모두 레이팅에 반영된 경기 날이 세 번 이상 있었어요.',
    beat: (winner, loser) => `${winner}, ${loser}에게 승리`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how, event, day) => `${how}. ${event}, ${day}`,
    percent: (value) => `${value}%`,
    /** Under the percentage. Must stay short. */
    chance: '확률',
  },
  peaks: {
    title: '역대 가장 높았던 Elo',
    text: '선수마다 경기 직후에 찍은 가장 좋은 숫자예요. 그날 밤까지 일어난 일만 썼어요.',
    after: (event, day) => `${event} 이후, ${day}`,
  },
  years: {
    title: '연도별 최고 Elo',
    text: '그해에 경기를 치른 모든 선수 가운데, 그해 마지막 경기 직후의 숫자가 가장 높은 선수예요.',
  },
};
