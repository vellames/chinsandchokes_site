import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'EloによるUFCの記録：最高Eloと最大の番狂わせ',
    description:
      'UFCの選手がこれまでに到達した最高Eloと、当サイトのEloが一番予想していなかった勝利。',
  },
  title: 'Eloによる記録',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'UFCの選手がこれまでに到達した最高の数字と、当サイトのEloが一番予想していなかった勝利です。<link>当サイトのEloの仕組み</link>',
  empty: '最初のレーティング更新のあと、ここに記録が表示されます。',
  upsets: {
    title: '最大の番狂わせ',
    text: '確率は、試合の直前に当サイトのEloが勝者に出していたものです。どちらの選手も、レーティング対象の試合日が3回以上ありました。',
    beat: (winner: string, loser: string) => `${winner}が${loser}に勝利`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how: string, event: string, day: string) => `${how}。${event}、${day}`,
    percent: (value: number) => `${value}%`,
    /** Under the percentage. Must stay short. */
    chance: '勝利確率',
  },
  peaks: {
    title: '歴代最高Elo',
    text: '各選手の試合直後の最高の数字です。その夜までに起きたことだけを使っています。',
    after: (event: string, day: string) => `${event}後、${day}`,
  },
  years: {
    title: '各年の最高Elo',
    text: 'その年に試合をした全選手のうち、年内最後の試合のあとの数字が一番高かった選手です。',
  },
};
