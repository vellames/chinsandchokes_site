import type { Messages } from '..';

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'UFCランキングのタイムマシン：1993年からのどの日でも',
    description:
      '日付と階級を選ぶと、その日までの結果だけで計算した当サイトのEloの首位と、その選手の今の順位がわかります。',
  },
  empty: 'タイムマシンは最初のデータ取り込みのあとに動き出します。',
  kicker: (division) => `タイムマシン · ${division}`,
  title: (day) => `${day}のランキング`,
  lead: (first, points, second) =>
    points === 0
      ? `${first}と${second}が同じEloで首位でした。`
      : `1位は${first}。2位の${second}に${points}ポイント差をつけていました。`,
  alone: (first) => `リストにいたのは${first}だけでした。`,
  future: (names, count) =>
    count === 1 ? `その後ろに、のちの1位となる${names}。` : `その後ろに、のちに1位となる${names}。`,
  moved: (first, last) => `当サイトの試合は${first}から${last}まで。これが一番近い日です。`,
  bar: {
    title: '毎年この日の当サイトの1位',
    run: (name, from, to) => (from === to ? `${name}、${from}年` : `${name}、${from}年から${to}年`),
  },
  days: {
    label: '日付を選ぶ',
    before: '1か月前',
    after: '1か月後',
    any: '誕生日でも、どの日でも',
    go: '見る',
  },
  divisions: '階級',
  list: {
    title: (division) => `${division}、その日の順位`,
    columns: 'その日のEloと今の順位',
    none: 'その日までの18か月に、この階級で試合をした選手はいませんでした。',
    rank: (rank) => `${rank}位`,
    moved: (places) =>
      places === 0 ? '同じ順位' : places > 0 ? `${places}つ上昇` : `${-places}つ下降`,
    retired: '引退',
    unranked: 'ランク外',
    lastFought: (month) => `最後の試合：${month}`,
  },
  note: (ranked) =>
    `最後の列は、今の当サイトのランキングでの位置です。リストは、その日までの18か月に試合をした選手を、当時わかっていた結果だけで並べています。この階級では${ranked}人です。`,
};
