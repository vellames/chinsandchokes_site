import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: '勝利の道：UFCのどの選手からどの選手へも',
    description:
      'AがBに勝ち、BがCに勝った。UFCの2選手をつなぐ最短の勝利の鎖。Matt SerraからJon Jonesまでは4つ。',
  },
  kicker: '勝利の道',
  title: '勝った相手が、勝った相手が…',
  intro: '2人の選手を選んでください。1人目から2人目まで、最短の勝利の鎖を探します。',
  found: {
    title: (from, to, steps) =>
      steps === 1 ? `${from}が${to}に勝利` : `${from}から${to}まで${steps}つ`,
    text: (steps, met) =>
      steps === 1
        ? '回り道なし。これは本当にあった試合です。'
        : `${steps}つの勝利が一本につながりました。${met ? '' : 'このサイトの試合では、2人の直接対決はありません。'}`,
  },
  none: {
    title: (from, to) => `${from}から${to}への道はありません`,
    text: 'すべての勝利と、負けた選手の勝利をたどっても、たどり着きません。',
    reverse: '逆向きで試す',
  },
  form: { from: 'スタート', to: 'ゴール', submit: '道を探す' },
  beat: 'が勝った相手',
  where: (event, day) => `${event}、${day}`,
  more: {
    title: 'ほかの不思議な道',
    pair: (from, to) => `${from}から${to}へ`,
    through: (names) => `経由：${names}`,
    steps: (steps) => `${steps}つ`,
    surprise: 'おまかせ',
  },
  note: 'このサイトの試合の公式結果をもとにした最短の道です。道がない組み合わせもあります。これは遊びで、どちらが勝つかを示すものではありません。',
};
