import type { Messages } from '..';

const points = (n: number) => `${n}ポイント`;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: 'EloでたどるUFCの時代：各階級を支配したのは誰か、年ごとに',
    description:
      '毎年の年末時点の当サイトElo1位を、直近のタイトルマッチの勝者と並べています。UFCの各階級で、誰が一番長くトップにいたのかがわかります。',
  },
  kicker: '時代 · 当サイトElo1位、年ごとに',
  title: '各階級を支配したのは誰か？',
  legend: {
    no1: {
      term: '当サイトの1位',
      text: '年末時点で、直近18か月に試合をした選手のうち、その階級でEloが一番高い選手です。',
    },
    era: {
      term: '時代',
      text: (years: number) =>
        `同じ選手が${years}年以上連続で1位だった期間です。年表ではライム色です。`,
    },
    none: {
      term: '時代なし',
      text: (years: number) =>
        `誰も${years}年続かないうちに1位が入れ替わった年です。年表ではグレーです。`,
    },
  },
  empty: '最初のレーティング更新のあと、ここに時代が表示されます。',
  men: '男子',
  women: '女子',
  /** Column headers of the list of divisions. */
  columns: { division: '階級', now: '現在の当サイト1位', longest: '最長の時代' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year: number) => `試合があった最後の年：${year}年`,
    fresh: (year: number) => `${year}年から`,
    streak: (years: number, since: number) => `${years}年連続、${since}年から`,
  },
  longest: (years: number, from: number, to: number) => `${years}年、${from}〜${to}年`,
  noEra: {
    title: 'まだ時代なし',
    text: (years: number) => `${years}年続けて守った選手はまだいません`,
  },
  note: '年表は、当サイトのデータでその階級に試合があった最初の年から始まります。階級を選ぶと、各年の1位とそのElo、直近のタイトルマッチの勝者を見られます。',
  division: {
    /** `division` is the weight class: "Lightweight". */
    metaTitle: (division: string) => `UFC${division}の時代：当サイトElo1位、年ごとに`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 years in a row, 2018 to 2020"). */
    metaDescription: (division: string, longest: { name: string; reign: string } | null) =>
      `毎年の年末時点で${division}のトップにいた選手を、直近のタイトルマッチの勝者と並べています。${longest ? `一番長くトップにいたのは${longest.name}：${longest.reign}。` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division: string) => `<eras>時代</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: '階級',
    title: (division: string) => `${division}を支配したのは誰か？`,
    /** The label of the list of eras, for screen readers. */
    eras: '時代の一覧',
    /** The years of an era. Must stay short. */
    span: (from: number, to: number) => `${from}〜${to}年`,
    asNo1: (years: number) => `${years}年間、当サイトの1位`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo: number, lead: number | null) =>
      `年末Eloの最高値${elo}${lead === null ? '' : ` · 最大リード${points(lead)}`}`,
    line: {
      title: '歴史を1本の線で',
      text: '1年につき四角ひとつです。上の段は当サイトの1位。下の段は、その選手がこの階級の直近のタイトルマッチの勝者でもあったかどうかを示します。',
    },
    reigns: {
      title: '歴代の1位、新しい順',
      text: '1年に1行ではなく、選手ひとりにつき1行です。行を開くと各年を見られます。',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed: number, compared: number) => `${compared}年中${agreed}年`,
        text: 'タイトルマッチの記録がある年のうち、当サイトの1位が直近のタイトルマッチの勝者でもあった年の数です。',
      },
      lead: {
        figure: points,
        text: (first: string, second: string, year: number) =>
          `当サイトの2位につけた最大のリードです。${year}年、${first}が${second}につけました。`,
      },
      names: {
        figure: (fighters: number) => `${fighters}人`,
        text: (year: number | undefined) =>
          `${year === undefined ? '' : `${year}年以降、`}年末を当サイトの1位で終えた選手の数です。`,
      },
    },
    notes: {
      no1: '<strong>当サイトの1位。</strong>最後の試合がこの階級で、それが年末から18か月以内だった選手のうち、最後の試合直後のEloが一番高い選手です。その階級の直近のタイトルマッチに勝った選手は、その後ほかの階級で試合をしても、この階級に数えます。',
      /** `<link>` goes to the page that explains our Elo. */
      title:
        '<strong>直近のタイトルマッチ。</strong>この階級で一番最近のタイトルマッチに勝った選手です。暫定タイトルも含みます。返上や剥奪は追っていないので、すでに階級を離れた選手の名前が出ることもあります。<link>当サイトのEloの仕組み</link>',
    },
  },
};
