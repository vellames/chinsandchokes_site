import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('ja');
const fights = (n: number) => `${count(n)}試合`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: '数字で見るUFCのジャッジ：誰と誰の採点が合うのか',
    description:
      'UFCの公式ジャッジ一人ひとりが、ほかのジャッジや当サイトのAIジャッジと同じ選手にラウンドを付ける割合です。',
  },
  title: '数字で見るUFCのジャッジ',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    '公式ジャッジ一人ひとりが、隣に座るジャッジや当サイトのAIジャッジと同じ選手にラウンドを付ける割合です。<link>当サイトのAIジャッジの仕組み</link>',
  empty: 'スコアカードつきの試合を最初に取り込んだあと、ここにジャッジが表示されます。',
  field: {
    title: '全ジャッジの合計',
    text: (rounds: number, scored: number, judges: number) =>
      `判定までもつれた${count(scored)}試合、${count(rounds)}ラウンドを、${count(judges)}人のジャッジが採点したデータです。当サイトのAIジャッジはこのラウンドの大半から学んでいるので、ここでの数字はやや高めに出ます。公平なテストはAIジャッジのページにあります。`,
    /** Each one ends a sentence that starts with a percentage: "86.4% of the time, ...". */
    facts: {
      peers: 'の割合で、公式ジャッジ2人が同じ選手にラウンドを付けています',
      ai: 'の割合で、当サイトのAIジャッジが公式ジャッジと同じ選手に付けています',
      alone: 'の割合で、ジャッジ1人がほかの2人と違う採点をしています',
    },
  },
  table: {
    title: 'ジャッジ別',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough: number) =>
      `${enough}試合以上を採点したジャッジを、試合数の多い順に並べています。誰の採点が一番うまいかのランキングではありません。ほかのジャッジと一致することと、正しいことは別です。接戦を多く担当するジャッジほど、食い違いも増えます。1、2ポイントの差は誤差です。`,
    /** Column headers. */
    columns: {
      judge: 'ジャッジ',
      peers: 'ほかのジャッジと一致',
      ai: '当サイトのAIジャッジと一致',
      alone: '1人だけ違う',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored: number, from: string, to: string) =>
      `${fights(scored)}、${from === to ? `${from}年` : `${from}〜${to}年`}`,
    more: (judges: number, enough: number) =>
      `ほかに${count(judges)}人のジャッジが${enough}試合未満を採点しています。これだけ少ないと数字は運で大きく振れるので、表には入れていません。`,
  },
  judge: {
    metaTitle: (name: string) => `${name}：数字で見るUFCのジャッジ`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name: string, scored: number, peers: string, ai: string) =>
      `${name}はUFCの${fights(scored)}を採点しました。ラウンドの勝者がほかの公式ジャッジと同じだった割合は${peers}、当サイトのAIジャッジと同じだった割合は${ai}です。`,
    all: '全ジャッジ',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored: number, rounds: number, from: string, to: string) =>
      `${from === to ? `${from}年` : `${from}年から${to}年`}に、判定までもつれたUFCの${fights(scored)}、合わせて${count(rounds)}ラウンドを採点した公式ジャッジです。`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name: string) => `${name}の数字`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: 'の割合で、ラウンドの勝者がほかの公式ジャッジと同じ',
      ai: 'の割合で、ラウンドの勝者が当サイトのAIジャッジと同じ',
      alone: 'の割合で、ほかの2人のジャッジと違う採点',
    },
    /** The same percentage for every judge together. */
    allJudges: (share: string) => `全ジャッジ：${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'これだけ試合が少ないと、数字は運で大きく振れます。1ラウンドで数ポイント動きます。<link>当サイトのAIジャッジの仕組み</link>',
      enough:
        'ほかのジャッジと一致することと、正しいことは別です。接戦を多く担当するジャッジほど、食い違いも増えます。<link>当サイトのAIジャッジの仕組み</link>',
    },
    split: {
      title: '採点が割れた試合',
      none: '当サイトにあるこのジャッジのスコアカードには、スプリット判定もマジョリティ判定もありません。',
      text: 'スプリット判定とマジョリティ判定、つまり3人のスコアカードの勝者がそろわなかった試合です。',
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (
        scored: number,
        had: { readonly winner: number; readonly loser: number; readonly draw: number },
      ) =>
        `${fights(scored)}。${[
          had.winner > 0 && `勝者を支持したのが${had.winner}試合`,
          had.loser > 0 && `敗者を支持したのが${had.loser}試合`,
          had.draw > 0 && `引き分けとしたのが${had.draw}試合`,
        ]
          .filter((part) => part !== false)
          .join('、')}です。`,
      /** The label of the list, for screen readers. */
      label: '割れたスコアカード',
      recent: (shown: number) => `直近の${shown}試合です。`,
      beat: (winner: string, loser: string) => `${winner}が${loser}に勝利`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how: string, event: string, day: string) => `${how}。${event}、${day}`,
      /** Who this judge's card had ahead. */
      side: { winner: '勝者を支持', loser: '敗者を支持', draw: '引き分け' },
    },
  },
};
