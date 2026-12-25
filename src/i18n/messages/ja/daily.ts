import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: '今日のファイター：UFC選手を当てよう',
    description: '毎日1人、6回まで。答えるたびに、合っているところと答えの方向がわかります。',
  },
  empty: '最初の「今日のファイター」はデータ取り込みのあとに登場します。',
  kicker: (day) => `今日のファイター · ${day}`,
  traits: {
    division: '階級',
    country: '国',
    stance: '構え',
    born: '生まれ',
    debut: (promotion) => `${promotion}デビュー`,
    best: '最高Elo',
  },
  facts: (wins, fights, promotion, best) =>
    `${promotion}で${fights}戦${wins}勝。${best === null ? '' : `最高Elo：${best}。`}`,
  teaser: {
    title: 'このファイターは誰？',
    text: '1日1人、6回まで。答えるたびに絵がはっきりします。',
    action: '今日の問題へ',
  },
};
