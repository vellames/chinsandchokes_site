import type { WinMethod, Words } from '.';

/**
 * The words of the fights domain, in Japanese. Same shape and conventions as `en.ts` (read its header).
 * Sentences are polite (です・ます), labels and headlines are short and plain. There are no spaces between
 * Japanese words and no plural forms; names stay in Latin letters as they come.
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

const points = (n: number) => `${n}ポイント`;

/** "1、2、3": Japanese lists take no "and". */
const list = (items: readonly string[]) => items.join('、');

/** "第1ラウンド", "第1・3ラウンド". */
const roundsNamed = (rounds: readonly number[]) => `第${rounds.join('・')}ラウンド`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'ユナニマス判定',
  decision_split: 'スプリット判定',
  decision_majority: 'マジョリティ判定',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'サブミッション',
  dq: '反則',
};

/** "KO/TKO（第5ラウンド）", "スプリット判定". */
const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]}（第${round}ラウンド）`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  `${roundsNamed(rounds)}でジャッジの採点が割れました。`;

const place = (rank: number) => (rank === 0 ? '王者' : `${rank}位`);

export const ja: Words = {
  text: {
    /** Items of one sentence in a row: "1、3", "Ana、Bia、Cris". */
    list,
    /** Finished sentences, one after the other: no space between them in Japanese. */
    sentences: (parts) => parts.join(''),
  },

  /** How a fighter stands, by the name the data gives it. */
  stance: {
    Orthodox: 'オーソドックス',
    Southpaw: 'サウスポー',
    Switch: 'スイッチ',
    'Open Stance': 'オープンスタンス',
    Sideways: 'サイドウェイ',
  },

  /** Weight classes and ranking lists, by the name the data gives them. */
  division: {
    Flyweight: 'フライ級',
    Bantamweight: 'バンタム級',
    Featherweight: 'フェザー級',
    Lightweight: 'ライト級',
    Welterweight: 'ウェルター級',
    Middleweight: 'ミドル級',
    'Light Heavyweight': 'ライトヘビー級',
    Heavyweight: 'ヘビー級',
    "Women's Strawweight": '女子ストロー級',
    "Women's Flyweight": '女子フライ級',
    "Women's Bantamweight": '女子バンタム級',
    "Women's Featherweight": '女子フェザー級',
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": '男子パウンド・フォー・パウンド',
    "Women's pound for pound": '女子パウンド・フォー・パウンド',
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: 'キャッチウェイト',
    'Catch Weight': 'キャッチウェイト',
    /** The early UFC: no weight limit. */
    'Open Weight': '無差別級',
    'Super Heavyweight': 'スーパーヘビー級',
  },

  story: {
    /** Inside a sentence or after a name: "スプリット判定". */
    decision: (method) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence. */
    ending,
    /** The same as the first words of a line: Japanese has no capitals, so it is the same text. */
    endingAlone: ending,
    /** One line for a list of fights: "Strickland、スプリット判定", "Van、KO/TKO（第5ラウンド）". */
    result: (winner, method, round) => `${winner}、${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: '引き分け',
    noContest: 'ノーコンテスト',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name, score, otherScore) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead: "互角、28–28". */
    aiEven: (a, b) => `互角、${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a, b) => `${a} vs. ${b}`,

    /** The title of a fight's page: headline style, no full stop. */
    headline: {
      noContest: (a, b) => `${a} vs. ${b}は勝者なしで終了`,
      draw: (a, b) => `${a} vs. ${b}は引き分け`,
      dq: (winner, loser) => `${winner}が${loser}に反則勝ち`,
      koTko: (winner, loser, round) => `${winner}が${loser}に第${round}ラウンドKO/TKO勝ち`,
      submission: (winner, loser, round) => `${winner}が${loser}に第${round}ラウンド一本勝ち`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a, b) => `${a} vs. ${b}は1つのラウンドで決まった`,
      split: (a, b) => `${a} vs. ${b}はジャッジの採点が割れた`,
      majority: (winner, loser) => `${winner}がジャッジ3人中2人の支持で${loser}に勝利`,
      unanimous: (winner, loser) => `${winner}がジャッジ3人全員の支持で${loser}に勝利`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round) =>
        `試合は第${round}ラウンドで止められ、公式にはどちらの選手の戦績にも数えられません。`,
      /**
       * A fight that was stopped. `detail` is how, as the data says it ("Punches", "Rear Naked Choke"; not
       * translated) or null; `time` is the clock of the last round, "4:32".
       */
      finish: (o) => {
        const when = `${o.detail ? `${o.detail}、` : ''}第${o.round}ラウンド${o.time}。`;
        if (o.card.kind === 'none') return when;
        if (o.card.kind === 'even')
          return `${when}当サイトのAIジャッジは、そこまで互角と採点していました。`;
        return `${when}当サイトのAIジャッジは、${o.card.rounds}ラウンドを終えて${o.card.untilThen ? 'そこまでは' : ''}${o.card.name}のリードと採点していました。`;
      },
      noScores: 'この試合にはラウンドごとの採点の記録がないため、結果とスタッツを載せています。',
      unconfirmed: 'ジャッジのラウンドごとの採点を確認できなかったため、結果だけを載せています。',
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round, title) =>
        `ジャッジの採点は、1つを除いてすべてのラウンドで一致しました。割れたのは第${round}ラウンドで、それが${title ? 'タイトルの行方' : '試合'}を決めました。`,
      agreed: 'ジャッジ3人は、すべてのラウンドで勝者が一致しました。',
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: '1ラウンド終了前に決着',
      notScored: '当サイトのAIジャッジは未採点',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round) => `第${round}ラウンド：フィニッシュ`,
      /** Every judge gave it to `name`. */
      won: (round, name) => `第${round}ラウンド：${name}`,
      split: (round) => `第${round}ラウンド：ジャッジが割れた`,
      /** Nobody scored it. */
      plain: (round) => `第${round}ラウンド`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round, name) => `第${round}ラウンド：当サイトの採点では${name}`,
      even: (round) => `第${round}ラウンド：互角`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: 'どちらの選手も有効打を当てませんでした。',
      sameStrikes: (landed) => `有効打は両者とも${landed}発でした。`,
      /** `name` landed more. */
      moreStrikes: (name, landed, otherLanded) =>
        `有効打は${name}の${landed}発に対し、相手は${otherLanded}発でした。`,
      /** At least one of the four is there. */
      actions: (name, did) => {
        const parts = [
          did.knockdowns > 0 && `ノックダウン${did.knockdowns}回`,
          did.takedowns &&
            `テイクダウン${did.takedowns.attempted}回中${did.takedowns.landed}回成功`,
          did.control && `コントロール${did.control}`,
          did.submissions > 0 && `サブミッション試行${did.submissions}回`,
        ].filter((part) => typeof part === 'string');
        return `${name}は${list(parts)}を記録しました。`;
      },
      deduction: (taken, name) => `レフェリーが${name}から${points(taken)}を減点しました。`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges, name) => `ジャッジは${judges}人全員が${name}に付けました。`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides, even) =>
        `ジャッジ：${[...sides.map((s) => `${s.name}に${s.votes}人`), ...(even > 0 ? [`互角が${even}人`] : [])].join('、')}。`,
    },

    /** What moved our AI judge in a round, as the model names it. It goes in a list. */
    factors: {
      'head strikes': '頭への打撃',
      'body strikes': 'ボディへの打撃',
      'leg strikes': '脚への打撃',
      knockdowns: 'ノックダウン',
      takedowns: 'テイクダウン',
      'control time': 'コントロール時間',
      'submissions and reversals': 'サブミッションとリバーサル',
      'non-significant strikes': '有効打以外の打撃',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        '頭へのクリーンヒットは、ジャッジにとって一番見えやすいものです。パンチの総数を数える前に、まずそれを数えてみてください。',
      'body strikes':
        'ボディへの打撃は観客があまり沸きませんが、これも有効な打撃として採点されます。',
      'leg strikes':
        'ローキックが一番評価されるのは、相手の動きを変えたときです。蹴りだけでなく、構えを見てください。',
      knockdowns:
        'ノックダウンは、ラウンドの中で一番はっきりしたダメージの証拠です。ジャッジは手数よりダメージを先に見ます。',
      takedowns:
        'テイクダウンは、そのあとに何をしたかで評価されます。決まったら、上になった選手がそのポジションで何をしたかを見てください。',
      'control time':
        '相手を抑え込むことが一番意味を持つのは、そこから打撃やサブミッションの脅威につながるときです。ジャッジはまずそこを見ます。',
      'submissions and reversals':
        'サブミッションの試みは、相手を本当に危ないところまで追い込めば、逃げられても評価されます。',
      'non-significant strikes':
        'ラウンドに大きな動きがなければ、クリンチやグラウンドでの細かい打撃が積み重なって効いてきます。',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: '当サイトのAIジャッジはこの試合を採点していません。スタッツがそろっていて、現行ルールの5分ラウンドであることが必要です。',
      /** A decision with no official round scores. */
      unconfirmed:
        '公式のラウンドごとの採点を確認できなかったため、当サイトの採点だけを載せています。',
      /** A stopped fight: the official cards were never published. */
      notPublic:
        'この試合の公式スコアカードは公開されていないため、当サイトの採点だけを載せています。',
      disagreed: judgesDisagreed,
      agreed: 'ジャッジは、すべてのラウンドで勝者が一致しました。',
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o) =>
        `レフェリーが第${o.round}ラウンドに${o.name}から${points(o.points)}を減点しました${o.included ? '。ここにあるスコアカードはすべて、この減点を含んでいます' : ''}。`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was: our Elo had `me` as the favorite, as the underdog, or neither. */
    draw: {
      favorite: (me) => `当サイトのEloは${me}の勝ちを予想していたので、引き分けで少し下がります。`,
      underdog: (me) => `当サイトのEloは${me}の負けを予想していたので、引き分けで少し上がります。`,
      even: '当サイトのEloでは互角の試合だったので、引き分けではほとんど変わりません。',
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me) =>
        `当サイトのEloは${me}の勝ちを予想していたので、この勝利の価値は小さくなりました。`,
      lost: (me) =>
        `当サイトのEloは${me}の勝ちを予想していたので、この敗戦の痛手は大きくなりました。`,
    },
    favorite: {
      won: (me) => `当サイトのEloでは${me}が有利だったので、この勝利の価値は少し小さくなりました。`,
      lost: (me) =>
        `当サイトのEloでは${me}が有利だったので、この敗戦の痛手は少し大きくなりました。`,
    },
    even: '当サイトのEloでは互角の試合でした。',
    underdog: {
      won: (me) => `当サイトのEloでは${me}が不利だったので、この勝利の価値は大きくなりました。`,
      lost: (me) =>
        `当サイトのEloでは${me}が不利だったので、この敗戦の痛手は少し小さくなりました。`,
    },
    clearUnderdog: {
      won: (me) =>
        `当サイトのEloは${me}の負けを予想していたので、この勝利の価値はずっと大きくなりました。`,
      lost: (me) =>
        `当サイトのEloは${me}の負けを予想していたので、この敗戦の痛手は小さくなりました。`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: '引き分けの重みはごくわずかです。',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: 'フィニッシュは僅差の判定より重く数えます。',
      comeback: (winner) =>
        `決着の場面を除くと、スタッツでは${winner}が劣勢でした。そのため逆転勝ちとして数え、価値は小さくなります。`,
      clearFinish: (winner) =>
        `${winner}はスタッツで優勢なままフィニッシュしました。一番重く数える勝ち方です。`,
      closeFinish: (winner) =>
        `${winner}はスタッツが僅差の試合でフィニッシュしたので、一方的な試合でのフィニッシュよりは軽く数えました。`,
      oneSidedDecision: '一方的な判定でした。フィニッシュとほぼ同じ重さで数えます。',
      decision: '判定は、一方的な試合でのフィニッシュより軽く数えます。',
      splitDecision: 'ジャッジの採点が割れました。スプリット判定はあまり重く数えません。',
      closeDecision: 'スコアカードは僅差でした。僅差の判定は軽く数えます。',
    },

    /**
     * A clear win also put the winner ahead of the loser in our ranking. `decision`: it was a unanimous
     * decision, otherwise a finish. `won`: `me` is the one who moved ahead.
     */
    passed: (o) =>
      `${o.decision ? 'ジャッジ全員が同じ勝者だったので' : '明確な勝利だったので'}、${o.me}は当サイトのランキングでも${o.them}${o.won ? 'の上に来ました' : 'の下になりました'}。`,
    newToRanking: (me) =>
      `${me}は当サイトのランキングに入ったばかりで、最初のうちの試合は数字を大きく動かします。`,
    /** The number moved against the result of the fight. */
    otherResults:
      '数字は同じ夜のほかの結果にも反応します。今回は、そちらの影響がこの試合そのものを上回りました。',
  },

  /** Headlines the home page and a fighter's page write from the data. No full stop unless it has two sentences. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner, loser) => `${winner}が${loser}を追い抜いた`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name, gain) => `${name}が${points(gain)}上昇`,
    /** Next to a leader's Elo of today. */
    atBest: 'キャリア最高値',
    belowBest: (below) => `キャリア最高値から${points(below)}下`,
    /**
     * Our AI judge saw another winner. `votes` of the `cards` official cards had `winner` (0 when the cards
     * we have don't say); `ours` is who our AI judge had.
     */
    disagreement: (o) => {
      const judges =
        o.votes === 0
          ? 'ジャッジ'
          : o.votes === o.cards && o.cards === 3
            ? 'ジャッジ3人全員'
            : `ジャッジ${o.votes}人`;
      return `${judges}は${o.winner}を支持。当サイトのAIジャッジは${o.ours}を支持。`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (rounds) =>
      `${roundsNamed(rounds)}で、AIジャッジの見方はジャッジの多数と違いました。`,
    /**
     * One round where our AI judge and most judges differed. `story` is the text about that round (from
     * `story.round`), `sure` is 50 to 100 and `barely` says it was close to a coin flip.
     */
    differentRound: (o) =>
      `分かれ目は第${o.round}ラウンドでした。${o.story}当サイトのAIジャッジは${o.name}に付け、確信度は${o.barely ? 'わずか' : ''}${o.sure}%でした。`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. `day` is a day in words. */
    career: {
      atPeak: (active) => (active ? '今がキャリアの最高点' : 'キャリアの最高点で離脱'),
      belowPeak: (below, day) => `${day}のピークから${points(below)}下`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak, day) => `ピーク：${peak}（${day}）`,
    },
  },

  /** Who was our No. 1 of a division, year by year. The title notes are about the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "3年連続（2018〜2020年）", "1年（2021年）". */
    reign: (o) =>
      o.years === 1 ? `1年（${o.from}年）` : `${o.years}年連続（${o.from}〜${o.to}年）`,
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "the champion". */
    title: {
      none: 'この階級ではまだタイトルマッチがありません。',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name) => `直近のタイトルマッチの勝者は${name}でした。`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o) => {
        const who = o.who.map((w) => `${w.name}（${w.years.join('、')}）`).join('、');
        const when =
          o.differed === o.years ? 'すべての年で' : `${o.years}年のうち${o.differed}年は`;
        return `${when}、直近のタイトルマッチの勝者は別の選手でした：${who}。`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year) =>
        `${year}年からは、同じ選手が直近のタイトルマッチの勝者でもありました。それより前にタイトルマッチはありません。`,
      /** `years` of the spell, one or more. */
      same: (years) =>
        years === 1
          ? '同じ選手が直近のタイトルマッチの勝者でもありました。'
          : 'どの年も、同じ選手が直近のタイトルマッチの勝者でもありました。',
    },
    /**
     * The opening line of a division's page: how many fighters had an era (three years in a row or more as
     * our No. 1), then the No. 1 of the latest year and the Elo points over our No. 2 (null with no No. 2).
     */
    summary: (o) => {
      const held =
        o.eras === 0
          ? '3年連続で当サイトの1位だった選手は、まだいません。'
          : `${o.eras}人の選手が、3年以上連続で当サイトの1位でした。`;
      if (!o.latest) return held;
      const ahead =
        o.latest.lead === null
          ? 'です'
          : `で、当サイトの2位を${points(o.latest.lead)}リードしています`;
      return `${held}直近の1位は${o.latest.name}${ahead}。`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3（ノーコンテスト1）". */
    recordWithNoContests: (record, noContests) => `${record}（ノーコンテスト${noContests}）`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: 'すべて',
      title: 'タイトルマッチ',
      finishes: 'フィニッシュ',
      losses: '負け',
    },
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day) => `引退前の最終Elo（${day}の試合後）`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day) => `Eloに数える最後の試合（${day}）のあとの当サイトのElo`,
      /**
       * An active fighter. `afterLast`: the Elo right after the last fight, when today's is another (results
       * of past opponents keep moving it), else null. `unranked`: under three UFC fights.
       */
      active: (o) =>
        [
          `当サイトのEloです。${o.through}までの試合を反映しています。`,
          o.afterLast !== null && `前戦の直後は${o.afterLast}でした。`,
          o.unranked && 'まだランク外です。ランク入りにはUFCで3試合が必要です。',
        ]
          .filter(Boolean)
          .join(''),
    },
  },

  /** Two fighters side by side. Say who our Elo favors, never who will win. */
  matchup: {
    /** What the reader should know before trusting the chance. */
    caveats: {
      menAndWomen: 'UFCでは男子と女子は対戦しないので、当サイトのEloでは比べられません。',
      unrated: '当サイトのEloには両者ともレーティング対象の試合が必要なので、確率は出せません。',
      weights: '2人は階級が違います。当サイトのEloは体格差を考慮していません。',
      inactive: (name) =>
        `${name}はUFCで現役ではないので、Eloに数える最後の試合のあとの数字を使っています。`,
      newcomer: (name) =>
        `${name}は当サイトのランキングに入ったばかりなので、数字はまだ大きく動くことがあります。`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a, b) => `${a}と${b}を並べて比較`,
      tooClose: '当サイトのEloではほぼ互角',
      clearFavorite: (name) => `当サイトのEloでは${name}がはっきり有利`,
      edge: (name) => `当サイトのEloでは${name}がやや有利`,
    },
    sameElo: '2人のEloは同じなので、確率はちょうど半々です。',
    /**
     * What the chance means. `ahead` has `apart` Elo points more; `share` is the chance of the one ahead,
     * 50 to 100; `coinFlip`: the two chances are almost the same.
     */
    chance: (o) =>
      [
        `Eloは${o.ahead}が${points(o.apart)}上です。`,
        `これだけ差のある選手同士が100回戦えば、当サイトのEloでは、上の選手が${o.share}回ほど勝つ見込みです。`,
        ...(o.coinFlip ? ['ほぼ五分五分です。'] : []),
      ].join(''),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: 'ランク外',
      notRankedLabel: 'UFC公式トップ15',
      champion: '王者',
      /** A place from 1 to 15. */
      place: (rank) => `${rank}位`,
      /**
       * Where the value holds. `division` only when it isn't the fighter's division by our count; `others`
       * are the other divisions the UFC ranks the fighter in (rank 0 is the champion).
       */
      label: (o) =>
        [
          `${o.division ? `${o.division}、` : ''}UFC公式ランキング`,
          ...o.others.map((other) => `${other.division}${place(other.rank)}`),
        ].join('、'),
    },
    /** The same place where the row already says "UFC": "王者", "2位", "ライトヘビー級1位". */
    officialPlace: (o) => `${o.division ?? ''}${place(o.rank)}`,
    /** In one line: "UFC王者", "UFC2位", "UFCライトヘビー級1位". Rank 0 is the champion. */
    officialLine: (o) => `UFC${o.division ?? ''}${place(o.rank)}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name, move) => `${name}（この年に${move === 'joined' ? '加入' : '離脱'}）`,
    /** How long a stay lasted. */
    years: {
      span: (from, to) => `${from}〜${to}年`,
      /** Still there. */
      since: (year) => `${year}年から`,
      /** We know when it started, not if it goes on. */
      joined: (year) => `${year}年に加入`,
      until: (year) => `${year}年まで`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year) => `${year}年に在籍`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: '手数',
      defense: '防御',
      accuracy: '命中率',
      takedowns: 'テイクダウン',
      control: 'コントロール',
      age: '年齢',
      reach: 'リーチ',
    },
    /** An average with one decimal: "5.2". */
    rate: (value) => value.toFixed(1),
    /** 0 to 1 as a whole percentage: "45%". */
    share: (value) => `${Math.round(100 * value)}%`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a, b) => `${a} vs. ${b}`,
    /** The distance in age, always four or more. */
    years: (years) => `${years}歳差`,
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches) => `${inches}インチ`,
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. The
     * numbers come written with `rate` or `share`.
     */
    volume: (one, n, two, m) => `1分あたりに当てる有効打は、${one}が${n}発、${two}が${m}発です。`,
    defense: (one, n, two, m) => `1分あたりにもらう有効打は、${one}が${n}発、${two}が${m}発です。`,
    accuracy: (one, n, two, m) => `放った有効打の命中率は、${one}が${n}、${two}が${m}です。`,
    takedowns: (one, n, two, m) =>
      `15分あたりのテイクダウン成功は、${one}が${n}回、${two}が${m}回です。`,
    control: (one, n, two, m) =>
      `試合時間のうち相手をコントロールしている割合は、${one}が${n}、${two}が${m}です。`,
    /** Years of birth, as "1990". */
    born: (a, yearA, b, yearB) => `${a}は${yearA}年生まれ、${b}は${yearB}年生まれです。`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer, inches, shorter, otherInches) =>
      `リーチは${longer}が${inches}インチ、${shorter}が${otherInches}インチです。`,
  },
};
