import { formatNumber } from '@/core/format';
import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'UFC史上最も接戦だった試合',
    description:
      'ジャッジの意見が最も多くのラウンドで割れた判定を、各ジャッジの採点とともにラウンドごとに。',
  },
  title: '史上最も接戦だった試合',
  intro: (alike, split, rounds) => {
    const which = split === rounds ? `全${rounds}ラウンド` : `${rounds}ラウンド中${split}ラウンド`;
    return alike === 1
      ? `当サイトのデータで、${which}でジャッジが割れた試合は1つだけです。`
      : `当サイトのデータで、${which}でジャッジが割れた試合は${alike}試合。その中で当サイトのAIジャッジが最も迷ったのがこの試合です。`;
  },
  empty: '最初のデータ取り込みのあと、ここに接戦が並びます。',
  where: (result, event, day) => `${result}。${event}、${day}。`,
  rounds: '各ラウンドの勝者',
  roundByRound: 'ラウンドごとに見る',
  list: {
    rest: 'リストの続き',
    titles: '最も接戦だったタイトルマッチ',
    of: (name) => `最も接戦：${name}`,
    filter: '試合の種類',
    all: 'すべての試合',
    titleFights: 'タイトルマッチ',
    byDivision: '階級別',
    byYear: '年別',
    split: (split, rounds) => `${split}／${rounds}`,
    splitNote: 'ジャッジが割れたラウンド',
    sure: (percent) => `${percent}%`,
    sureNote: '当サイトのAIジャッジの確信度',
    none: 'すべての採点がそろった該当の試合は、当サイトのデータにありません。',
  },
  note: (total) =>
    `全ジャッジのラウンドごとの採点と当サイトのAIジャッジの採点がそろった判定${formatNumber(total, 'ja')}試合から。ジャッジの選んだ勝者が割れたラウンドの多い順、次に当サイトのAIジャッジの迷いが大きい順です。接戦は誤審という意味ではありません。`,
};
