import type { Messages } from '..';

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name) => `${name}に似た戦い方をするのは誰？`,
    description: (name, other) =>
      `比べた選手の中で${name}に最も近いのは${other}。グラウンドの時間、コントロール、打撃、テイクダウンを並べて比較。`,
  },
  kicker: (name) => `${name}に似た戦い方をするのは誰？`,
  title: {
    star: (name) => `スター選手で最も近いのは${name}`,
    anyone: (name) => `最も近いのは${name}`,
  },
  closerThan: '次の割合の選手より近い',
  men: (other, name, share) =>
    `${other}の戦い方は、比べた男子選手の${share}よりも${name}に近いです。`,
  women: (other, name, share) =>
    `${other}の戦い方は、比べた女子選手の${share}よりも${name}に近いです。`,
  notQuality: '強さではなく、戦い方の比較です。',
  percent: (share) => `${share}%`,
  habits: {
    title: '7つの傾向を並べて比較',
    intro: '線の左端は比べた選手の中で最も低い値、右端は最も高い値です。',
    biggest: '最も大きな違い',
    both: (a, one, b, other) => `${a}：${one}。${b}：${other}。`,
  },
  habit: {
    ground: 'グラウンドの時間',
    control: 'コントロール時間',
    taken: '被弾した打撃',
    takedowns: 'テイクダウンの試み',
    submissions: 'サブミッションの試み',
    head: '頭部への打撃の割合',
    landed: '当てた打撃',
  },
  list: {
    stars: '次に近い選手',
    everyone: '全選手で最も近い順',
    label: '比べる相手',
    elo: (elo) => `Elo ${elo}以上`,
    all: '全選手',
    none: 'これほど高いEloで比べられる選手はほかにいません。全選手のリストをご覧ください。',
  },
  more: {
    distance: 'スタンドの時間が長い',
    clinch: 'クリンチの時間が長い',
    ground: 'グラウンドの時間が長い',
    head: '頭部への打撃の割合が高い',
    body: 'ボディへの打撃の割合が高い',
    leg: '脚への打撃の割合が高い',
    control: 'コントロール時間が長い',
    controlled: 'コントロールされた時間が長い',
    landed: '当てた打撃が多い',
    taken: '被弾が多い',
    takedowns: 'テイクダウンの試みが多い',
    submissions: 'サブミッションの試みが多い',
    knockdowns: 'ノックダウンが多い',
  },
  less: {
    distance: 'スタンドの時間が短い',
    clinch: 'クリンチの時間が短い',
    ground: 'グラウンドの時間が短い',
    head: '頭部への打撃の割合が低い',
    body: 'ボディへの打撃の割合が低い',
    leg: '脚への打撃の割合が低い',
    control: 'コントロール時間が短い',
    controlled: 'コントロールされた時間が短い',
    landed: '当てた打撃が少ない',
    taken: '被弾が少ない',
    takedowns: 'テイクダウンの試みが少ない',
    submissions: 'サブミッションの試みが少ない',
    knockdowns: 'ノックダウンが少ない',
  },
  about: {
    title: (name) => `では、${name}は？`,
    text: (name, share) => `${share}の選手より近いです。${name}との違いが最も大きいのはここです：`,
  },
  note: 'このサイトの試合のうち、ポジションの時間が計測されたラウンドから。6試合かつ40分以上の選手が対象です。打撃、テイクダウン、サブミッションは15分あたりの数です。',
};
