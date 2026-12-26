import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('ko');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: '숫자로 보는 UFC: 경기는 어떻게 끝나나, 우리 Elo 검증',
    description:
      'UFC 경기가 체급별, 연도별로 어떻게 끝나는지, 그리고 우리 Elo가 우세로 본 선수가 실제로 얼마나 자주 이겼는지 보여드려요.',
  },
  title: '숫자로 보는 UFC',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights, since) =>
    `경기가 어떻게 끝나는지, 그리고 우리 Elo가 우세로 본 선수가 실제로 얼마나 자주 이겼는지 보여드려요.${since ? ` ${since}년 이후 ${count(fights)}경기를 바탕으로 했어요.` : ''}`,
  empty: '경기를 처음 불러온 뒤에 숫자가 여기에 나와요.',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part) => `${(100 * part).toFixed(1)}%`,
  elo: {
    title: '우리 Elo는 잘 맞을까?',
    text: '경기 전에 우리 Elo는 숫자가 높은 쪽에 이길 확률을 줘요. 60%라고 하면, 그 선수는 10경기 중 6경기쯤 이겨야 해요. 실제로는 이랬어요.',
    /** `share` is a percentage already written out: "64.2%". */
    favored: (share, fights) =>
      `${count(fights)}경기 가운데 ${share}에서 우리 Elo가 우세로 본 선수가 이겼어요.`,
    /** Column headers. */
    columns: {
      chance: 'Elo가 준 확률',
      fights: '경기',
      said: '예상',
      won: '우세한 쪽 승리',
    },
    /** A range of chances, in percent. */
    band: (from, to) => (to === 100 ? `${from}% 이상` : `${from}%~${to}%`),
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights) =>
      `승자가 있고, 두 선수 모두 레이팅에 반영된 경기 날이 ${nights}번을 넘는 경기만 셌어요. 그 전에는 숫자가 말해 주는 게 별로 없어요. 확률은 매번 그날 밤까지 일어난 일만 써요. 표의 한 줄에 경기 수가 적으면 몇 포인트 차이는 운이에요. 이건 우리 Elo가 누구의 우세로 보는지를 말할 뿐, 누가 이길지를 말하는 게 아니고 베팅 조언도 아니에요. <link>우리 Elo는 어떻게 계산하나</link>`,
  },
  divisions: {
    title: '체급별로 경기는 어떻게 끝나나',
    text: '남성부에서는 체급이 무거울수록 KO로 끝나는 경기가 많아요. 판정에는 판정승과 무승부가 들어가요. 남은 몇 경기는 실격으로 끝났어요.',
    /** Column header. */
    name: '체급',
  },
  years: {
    title: '연도별로 경기는 어떻게 끝나나',
    text: '초창기에는 경기 수가 적었고 처음에는 저지도 없었기 때문에, 그때의 숫자는 들쭉날쭉해요.',
    /** Column header. */
    name: '연도',
  },
};
