import type { WinMethod, Words } from '.';

/**
 * The words of the fights domain, in Korean. Same shape and conventions as `en.ts` (read its header).
 * Sentences are friendly and polite (해요체); labels and headlines are short and plain. Korean has no plural
 * forms. Names stay in Latin letters as they come, so the particle after one is written both ways ("은(는)").
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

const points = (n: number) => `${n}점`;

/** "1, 2, 3": Korean lists take no "and". */
const list = (items: readonly string[]) => items.join(', ');

/** "1라운드", "1·3라운드". */
const roundsNamed = (rounds: readonly number[]) => `${rounds.join('·')}라운드`;

/**
 * The particle after a word: Korean picks it by the last sound. A Korean word says which one it is; a name in
 * Latin letters doesn't (the spelling isn't the sound), so it gets both, "Jones은(는)", as Korean forms do.
 */
const particle = (word: string, closed: string, open: string) => {
  const last = word.charCodeAt(word.length - 1);
  if (last < 0xac00 || last > 0xd7a3) return `${closed}(${open})`;
  return (last - 0xac00) % 28 !== 0 ? closed : open;
};
/** The topic: "라이트급은", "Jones은(는)". */
const topic = (word: string) => `${word}${particle(word, '은', '는')}`;
/** The subject: "라이트급이", "Jones이(가)". */
const subject = (word: string) => `${word}${particle(word, '이', '가')}`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: '만장일치 판정',
  decision_split: '스플릿 판정',
  decision_majority: '머저리티 판정',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: '서브미션',
  dq: '실격',
};

/** "5라운드 KO/TKO", "스플릿 판정". */
const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${round}라운드 ${FINISHES[method]}`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  `${roundsNamed(rounds)}에서 저지들의 채점이 갈렸어요.`;

const place = (rank: number) => (rank === 0 ? '챔피언' : `${rank}위`);

export const ko: Words = {
  text: {
    /** Items of one sentence in a row: "1, 3", "Ana, Bia, Cris". */
    list,
    /** Finished sentences, one after the other. */
    sentences: (parts) => parts.join(' '),
  },

  /** How a fighter stands, by the name the data gives it. */
  stance: {
    Orthodox: '오소독스',
    Southpaw: '사우스포',
    Switch: '스위치',
    'Open Stance': '오픈 스탠스',
    Sideways: '사이드웨이',
  },

  /** Weight classes and ranking lists, by the name the data gives them. */
  division: {
    Flyweight: '플라이급',
    Bantamweight: '밴텀급',
    Featherweight: '페더급',
    Lightweight: '라이트급',
    Welterweight: '웰터급',
    Middleweight: '미들급',
    'Light Heavyweight': '라이트헤비급',
    Heavyweight: '헤비급',
    "Women's Strawweight": '여성 스트로급',
    "Women's Flyweight": '여성 플라이급',
    "Women's Bantamweight": '여성 밴텀급',
    "Women's Featherweight": '여성 페더급',
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": '남성 파운드 포 파운드',
    "Women's pound for pound": '여성 파운드 포 파운드',
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: '캐치웨이트',
    'Catch Weight': '캐치웨이트',
    /** The early UFC: no weight limit. */
    'Open Weight': '무제한급',
    'Super Heavyweight': '슈퍼헤비급',
  },

  story: {
    /** Inside a sentence or after a name: "스플릿 판정". */
    decision: (method) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence: "스플릿 판정", "5라운드 KO/TKO". */
    ending,
    /** The same as the first words of a line: Korean has no capitals, so it is the same text. */
    endingAlone: ending,
    /** One line for a list of fights: "Strickland, 스플릿 판정", "Van, 5라운드 KO/TKO". */
    result: (winner, method, round) => `${winner}, ${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: '무승부',
    noContest: '노 콘테스트',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name, score, otherScore) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead: "동점, 28–28". */
    aiEven: (a, b) => `동점, ${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a, b) => `${a} vs. ${b}`,

    /** The title of a fight's page: headline style, no full stop. */
    headline: {
      noContest: (a, b) => `${a} vs. ${b}, 승자 없이 종료`,
      draw: (a, b) => `${a} vs. ${b}, 무승부로 종료`,
      dq: (winner, loser) => `${winner}, ${loser}에게 실격승`,
      koTko: (winner, loser, round) => `${winner}, ${loser}에게 ${round}라운드 KO/TKO승`,
      submission: (winner, loser, round) => `${winner}, ${loser}에게 ${round}라운드 서브미션승`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a, b) => `${a} vs. ${b}, 한 라운드가 승부를 갈랐다`,
      split: (a, b) => `${a} vs. ${b}, 저지들의 채점이 갈렸다`,
      majority: (winner, loser) => `${winner}, 저지 3명 중 2명의 채점으로 ${loser}에게 승리`,
      unanimous: (winner, loser) => `${winner}, 저지 3명 전원의 채점으로 ${loser}에게 승리`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round) =>
        `경기는 ${round}라운드에 중단됐고, 공식적으로 두 선수 누구의 전적에도 들어가지 않아요.`,
      /**
       * A fight that was stopped. `detail` is how, as the data says it ("Punches", "Rear Naked Choke"; not
       * translated) or null; `time` is the clock of the last round, "4:32".
       */
      finish: (o) => {
        const when = `${o.detail ? `${o.detail}, ` : ''}${o.round}라운드 ${o.time}.`;
        if (o.card.kind === 'none') return when;
        if (o.card.kind === 'even')
          return `${when} 우리 AI 저지는 그때까지 동점으로 채점하고 있었어요.`;
        return `${when} 우리 AI 저지는 ${o.card.untilThen ? `그때까지 채점한 ${o.card.rounds}개 라운드에서는` : `${o.card.rounds}개 라운드를 채점한 시점에`} ${o.card.name}의 우세로 채점하고 있었어요.`;
      },
      noScores: '이 경기는 라운드별 채점 기록이 없어서 결과와 스탯만 보여드려요.',
      unconfirmed: '저지들의 라운드별 채점을 확인하지 못해서 결과만 보여드려요.',
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round, title) =>
        `저지들은 한 라운드만 빼고 모든 라운드에서 의견이 같았어요. 갈린 건 ${round}라운드였고, 그 라운드가 ${title ? '타이틀의 주인을' : '승부를'} 정했어요.`,
      agreed: '저지 3명은 모든 라운드에서 같은 선수를 승자로 봤어요.',
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: '한 라운드가 끝나기 전에 종료',
      notScored: '우리 AI 저지가 채점하지 않은 경기',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round) => `${round}라운드: 피니시`,
      /** Every judge gave it to `name`. */
      won: (round, name) => `${round}라운드: ${name}`,
      split: (round) => `${round}라운드: 저지들의 채점이 갈림`,
      /** Nobody scored it. */
      plain: (round) => `${round}라운드`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round, name) => `${round}라운드: 우리 채점으로는 ${name}`,
      even: (round) => `${round}라운드: 동점`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: '두 선수 모두 유효타를 하나도 맞히지 못했어요.',
      sameStrikes: (landed) => `유효타는 두 선수 모두 ${landed}회였어요.`,
      /** `name` landed more. */
      moreStrikes: (name, landed, otherLanded) =>
        `유효타는 ${name} ${landed}회, 상대 ${otherLanded}회였어요.`,
      /** At least one of the four is there. */
      actions: (name, did) => {
        const parts = [
          did.knockdowns > 0 && `넉다운 ${did.knockdowns}회`,
          did.takedowns &&
            `테이크다운 ${did.takedowns.attempted}회 시도 중 ${did.takedowns.landed}회 성공`,
          did.control && `컨트롤 ${did.control}`,
          did.submissions > 0 && `서브미션 시도 ${did.submissions}회`,
        ].filter((part) => typeof part === 'string');
        return `${name}의 기록: ${list(parts)}.`;
      },
      deduction: (taken, name) => `레퍼리가 ${name}에게서 ${points(taken)}을 감점했어요.`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges, name) => `저지 ${judges}명 전원이 이 라운드를 ${name}에게 줬어요.`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides, even) =>
        `저지 채점: ${[...sides.map((s) => `${s.name} ${s.votes}명`), ...(even > 0 ? [`동점 ${even}명`] : [])].join(', ')}.`,
    },

    /** What moved our AI judge in a round, as the model names it. It goes in a list. */
    factors: {
      'head strikes': '머리 타격',
      'body strikes': '바디 타격',
      'leg strikes': '다리 타격',
      knockdowns: '넉다운',
      takedowns: '테이크다운',
      'control time': '컨트롤 타임',
      'submissions and reversals': '서브미션과 리버설',
      'non-significant strikes': '유효타가 아닌 타격',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        '머리에 깨끗하게 들어간 타격은 저지 눈에 가장 잘 띄어요. 전체 펀치 수를 세기 전에 그것부터 세어 보세요.',
      'body strikes': '바디 타격은 관중 반응이 덜하지만, 똑같이 유효한 타격으로 채점돼요.',
      'leg strikes':
        '레그킥은 상대의 움직임을 바꿔 놓을 때 가장 높게 평가돼요. 킥만 보지 말고 스탠스를 보세요.',
      knockdowns:
        '넉다운은 한 라운드에서 가장 분명한 데미지의 증거예요. 저지는 활동량보다 데미지를 먼저 봐요.',
      takedowns:
        '테이크다운은 그 뒤에 무엇을 했느냐로 평가돼요. 성공한 뒤에 위에 있는 선수가 그 포지션에서 무엇을 했는지 보세요.',
      'control time':
        '상대를 눌러 두는 건 타격이나 서브미션 위협으로 이어질 때 가장 의미가 커요. 저지는 그것부터 봐요.',
      'submissions and reversals':
        '서브미션 시도는 상대를 정말 위험한 상황까지 몰았다면, 빠져나갔더라도 점수가 돼요.',
      'non-significant strikes':
        '라운드에 큰 장면이 없으면, 클린치와 그라운드에서 나온 잔타격이 쌓여서 차이를 만들어요.',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: '우리 AI 저지는 이 경기를 채점하지 않았어요. 스탯이 빠짐없이 있어야 하고, 지금 규정의 5분 라운드여야 해요.',
      /** A decision with no official round scores. */
      unconfirmed: '공식 라운드별 채점을 확인하지 못해서 우리 채점표만 실었어요.',
      /** A stopped fight: the official cards were never published. */
      notPublic: '이 경기는 공개된 공식 채점표가 없어서 우리 채점표만 실었어요.',
      disagreed: judgesDisagreed,
      agreed: '저지들은 모든 라운드에서 같은 선수를 승자로 봤어요.',
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o) =>
        `레퍼리가 ${o.round}라운드에 ${o.name}에게서 ${points(o.points)}을 감점했어요${o.included ? '. 여기 있는 채점표에는 모두 이 감점이 들어가 있어요' : ''}.`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was: our Elo had `me` as the favorite, as the underdog, or neither. */
    draw: {
      favorite: (me) => `우리 Elo는 ${me}의 승리를 예상했기 때문에, 무승부로 점수가 조금 깎여요.`,
      underdog: (me) => `우리 Elo는 ${me}의 패배를 예상했기 때문에, 무승부로 점수가 조금 올라요.`,
      even: '우리 Elo로는 팽팽한 경기였기 때문에, 무승부로는 거의 달라지지 않아요.',
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me) => `우리 Elo는 ${me}의 승리를 예상했기 때문에, 이 승리의 값어치는 작았어요.`,
      lost: (me) => `우리 Elo는 ${me}의 승리를 예상했기 때문에, 이 패배의 타격은 더 컸어요.`,
    },
    favorite: {
      won: (me) => `우리 Elo로는 ${me} 쪽이 우세했기 때문에, 이 승리의 값어치는 조금 작았어요.`,
      lost: (me) => `우리 Elo로는 ${me} 쪽이 우세했기 때문에, 이 패배의 타격은 조금 더 컸어요.`,
    },
    even: '우리 Elo로는 팽팽한 경기였어요.',
    underdog: {
      won: (me) => `우리 Elo로는 ${me} 쪽이 언더독이었기 때문에, 이 승리의 값어치는 더 컸어요.`,
      lost: (me) => `우리 Elo로는 ${me} 쪽이 언더독이었기 때문에, 이 패배의 타격은 조금 작았어요.`,
    },
    clearUnderdog: {
      won: (me) => `우리 Elo는 ${me}의 패배를 예상했기 때문에, 이 승리의 값어치는 훨씬 컸어요.`,
      lost: (me) => `우리 Elo는 ${me}의 패배를 예상했기 때문에, 이 패배의 타격은 작았어요.`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: '무승부는 거의 반영되지 않아요.',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: '피니시는 접전 판정보다 크게 반영돼요.',
      comeback: (winner) =>
        `피니시 장면을 빼면 스탯에서는 ${subject(winner)} 밀리고 있었어요. 그래서 역전승으로 반영됐고, 역전승은 값어치가 더 작아요.`,
      clearFinish: (winner) =>
        `${topic(winner)} 스탯에서 앞선 채로 피니시까지 냈어요. 가장 크게 반영되는 승리예요.`,
      closeFinish: (winner) =>
        `${topic(winner)} 스탯이 팽팽한 경기에서 피니시를 냈기 때문에, 일방적인 경기의 피니시보다는 작게 반영됐어요.`,
      oneSidedDecision: '일방적인 판정이었어요. 피니시와 거의 같은 크기로 반영돼요.',
      decision: '판정은 일방적인 경기의 피니시보다 작게 반영돼요.',
      splitDecision: '저지들의 채점이 갈렸어요. 스플릿 판정은 별로 반영되지 않아요.',
      closeDecision: '채점표가 접전이었어요. 접전 판정은 더 작게 반영돼요.',
    },

    /**
     * A clear win also put the winner ahead of the loser in our ranking. `decision`: it was a unanimous
     * decision, otherwise a finish. `won`: `me` is the one who moved ahead.
     */
    passed: (o) =>
      `${o.decision ? '저지 전원의 채점이 같았기 때문에' : '확실한 승리였기 때문에'}, ${topic(o.me)} 순위에서도 ${o.them}보다 ${o.won ? '위로 올라갔어요' : '아래로 내려갔어요'}.`,
    newToRanking: (me) =>
      `${topic(me)} 우리 랭킹에 막 들어온 선수였고, 초반 경기일수록 숫자가 크게 움직여요.`,
    /** The number moved against the result of the fight. */
    otherResults:
      '숫자는 같은 날 다른 경기 결과에도 반응해요. 이번에는 그 영향이 이 경기 자체보다 컸어요.',
  },

  /** Headlines the home page and a fighter's page write from the data. No full stop unless it has two sentences. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner, loser) => `${winner}, ${loser} 추월`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name, gain) => `${name}, ${points(gain)} 상승`,
    /** Next to a leader's Elo of today. */
    atBest: '커리어 최고점',
    belowBest: (below) => `커리어 최고점보다 ${points(below)} 아래`,
    /**
     * Our AI judge saw another winner. `votes` of the `cards` official cards had `winner` (0 when the cards
     * we have don't say); `ours` is who our AI judge had.
     */
    disagreement: (o) => {
      const judges =
        o.votes === 0
          ? '저지들은'
          : o.votes === o.cards && o.cards === 3
            ? '저지 3명 전원은'
            : `저지 ${o.votes}명은`;
      return `${judges} ${o.winner}의 손을 들었다. 우리 AI 저지는 ${o.ours}의 손을 들었다.`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (rounds) => `AI 저지는 ${roundsNamed(rounds)}를 저지 다수와 다르게 봤어요.`,
    /**
     * One round where our AI judge and most judges differed. `story` is the text about that round (from
     * `story.round`), `sure` is 50 to 100 and `barely` says it was close to a coin flip.
     */
    differentRound: (o) =>
      `차이는 ${o.round}라운드에서 났어요. ${o.story} 우리 AI 저지는 이 라운드를 ${o.name}에게 줬고, 확신도는 ${o.barely ? '겨우 ' : ''}${o.sure}%였어요.`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. `day` is a day in words. */
    career: {
      atPeak: (active) => (active ? '지금이 커리어 최고점' : '커리어 최고점에서 떠남'),
      belowPeak: (below, day) => `${day}의 최고점보다 ${points(below)} 아래`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak, day) => `최고점: ${peak} (${day})`,
    },
  },

  /** Who was our No. 1 of a division, year by year. The title notes are about the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "3년 연속 (2018~2020년)", "1년 (2021년)". */
    reign: (o) => (o.years === 1 ? `1년 (${o.from}년)` : `${o.years}년 연속 (${o.from}~${o.to}년)`),
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "the champion". */
    title: {
      none: '이 체급에서는 아직 타이틀전이 없었어요.',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name) => `가장 최근 타이틀전은 ${subject(name)} 이긴 상태였어요.`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when = o.differed === o.years ? '모든 해에' : `${o.years}년 중 ${o.differed}년은`;
        return `${when} 가장 최근 타이틀전을 이긴 선수가 다른 선수였어요: ${who}.`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year) =>
        `${year}년부터는 같은 선수가 가장 최근 타이틀전도 이긴 상태였어요. 그 전에는 타이틀전이 없었어요.`,
      /** `years` of the spell, one or more. */
      same: (years) =>
        years === 1
          ? '같은 선수가 가장 최근 타이틀전도 이긴 상태였어요.'
          : '매년 같은 선수가 가장 최근 타이틀전도 이긴 상태였어요.',
    },
    /**
     * The opening line of a division's page: how many fighters had an era (three years in a row or more as
     * our No. 1), then the No. 1 of the latest year and the Elo points over our No. 2 (null with no No. 2).
     */
    summary: (o) => {
      const held =
        o.eras === 0
          ? '3년 연속으로 우리 1위였던 선수는 아직 없어요.'
          : `선수 ${o.eras}명이 3년 이상 연속으로 우리 1위였어요.`;
      if (!o.latest) return held;
      const ahead =
        o.latest.lead === null
          ? '1위예요'
          : `1위로, 우리 2위보다 ${points(o.latest.lead)} 앞서 있어요`;
      return `${held} 가장 최근에는 ${subject(o.latest.name)} ${ahead}.`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3 (노 콘테스트 1)". */
    recordWithNoContests: (record, noContests) => `${record} (노 콘테스트 ${noContests})`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: '전체',
      title: '타이틀전',
      finishes: '피니시',
      losses: '패배',
    },
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day) => `은퇴 전 마지막 Elo (${day} 경기 후)`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day) => `Elo에 반영된 마지막 경기(${day}) 이후의 우리 Elo`,
      /**
       * An active fighter. `afterLast`: the Elo right after the last fight, when today's is another (results
       * of past opponents keep moving it), else null. `unranked`: under three UFC fights.
       */
      active: (o) =>
        [
          `우리 Elo예요. ${o.through}까지의 경기를 반영했어요.`,
          o.afterLast !== null && `마지막 경기 직후에는 ${points(o.afterLast)}이었어요.`,
          o.unranked && '아직 랭킹 밖이에요. 랭킹에 들려면 UFC에서 3경기를 치러야 해요.',
        ]
          .filter(Boolean)
          .join(' '),
    },
  },

  /** Two fighters side by side. Say who our Elo favors, never who will win. */
  matchup: {
    /** What the reader should know before trusting the chance. */
    caveats: {
      menAndWomen: 'UFC에서 남성과 여성은 맞붙지 않기 때문에, 우리 Elo로는 비교할 수 없어요.',
      unrated: '우리 Elo는 두 선수 모두 반영된 경기가 있어야 해서, 보여드릴 확률이 없어요.',
      weights: '두 선수는 체급이 달라요. 우리 Elo는 체격에 대해서는 아무것도 몰라요.',
      inactive: (name) =>
        `${topic(name)} UFC에서 활동 중이 아니라서, Elo에 반영된 마지막 경기 이후의 숫자를 썼어요.`,
      newcomer: (name) =>
        `${topic(name)} 우리 랭킹에 막 들어온 선수라서, 숫자가 아직 크게 움직일 수 있어요.`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a, b) => `${a} vs. ${b}, 나란히 비교`,
      tooClose: '우리 Elo로는 우열을 가릴 수 없다',
      clearFavorite: (name) => `우리 Elo로는 ${name}의 뚜렷한 우세`,
      edge: (name) => `우리 Elo로는 ${name}의 근소한 우세`,
    },
    sameElo: '두 선수의 Elo가 같아서, 확률은 정확히 반반이에요.',
    /**
     * What the chance means. `ahead` has `apart` Elo points more; `share` is the chance of the one ahead,
     * 50 to 100; `coinFlip`: the two chances are almost the same.
     */
    chance: (o) =>
      [
        `Elo는 ${subject(o.ahead)} ${points(o.apart)} 높아요.`,
        `이만큼 차이 나는 선수끼리 100번 싸운다면, 우리 Elo는 높은 쪽이 ${o.share}번쯤 이길 것으로 봐요.`,
        ...(o.coinFlip ? ['거의 동전 던지기에 가까워요.'] : []),
      ].join(' '),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: '랭킹 밖',
      notRankedLabel: 'UFC 공식 톱 15 기준',
      champion: '챔피언',
      /** A place from 1 to 15. */
      place: (rank) => `${rank}위`,
      /**
       * Where the value holds. `division` only when it isn't the fighter's division by our count; `others`
       * are the other divisions the UFC ranks the fighter in (rank 0 is the champion).
       */
      label: (o) =>
        [
          `${o.division ? `${o.division}, ` : ''}UFC 공식 랭킹`,
          ...o.others.map((other) => `${other.division} ${place(other.rank)}`),
        ].join(', '),
    },
    /** The same place where the row already says "UFC": "챔피언", "2위", "라이트헤비급 1위". */
    officialPlace: (o) => `${o.division ? `${o.division} ` : ''}${place(o.rank)}`,
    /** In one line: "UFC 챔피언", "UFC 2위", "UFC 라이트헤비급 1위". Rank 0 is the champion. */
    officialLine: (o) => `UFC ${o.division ? `${o.division} ` : ''}${place(o.rank)}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name, move) => `${name} (그해 ${move === 'joined' ? '합류' : '떠남'})`,
    /** How long a stay lasted. */
    years: {
      span: (from, to) => `${from}~${to}년`,
      /** Still there. */
      since: (year) => `${year}년부터`,
      /** We know when it started, not if it goes on. */
      joined: (year) => `${year}년 합류`,
      until: (year) => `${year}년까지`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year) => `${year}년 소속`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: '타격량',
      defense: '방어',
      accuracy: '정확도',
      takedowns: '테이크다운',
      control: '컨트롤',
      age: '나이',
      reach: '리치',
    },
    /** An average with one decimal: "5.2". */
    rate: (value) => value.toFixed(1),
    /** 0 to 1 as a whole percentage: "45%". */
    share: (value) => `${Math.round(100 * value)}%`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a, b) => `${a} vs. ${b}`,
    /** The distance in age, always four or more. */
    years: (years) => `${years}살 차이`,
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches) => `${inches}인치`,
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. The
     * numbers come written with `rate` or `share`.
     */
    volume: (one, n, two, m) => `1분에 맞히는 유효타는 ${one} ${n}회, ${two} ${m}회예요.`,
    defense: (one, n, two, m) => `1분에 허용하는 유효타는 ${one} ${n}회, ${two} ${m}회예요.`,
    accuracy: (one, n, two, m) => `시도한 유효타의 적중률은 ${one} ${n}, ${two} ${m}예요.`,
    takedowns: (one, n, two, m) => `15분당 테이크다운 성공은 ${one} ${n}회, ${two} ${m}회예요.`,
    control: (one, n, two, m) =>
      `경기 시간 중 상대를 컨트롤한 비율은 ${one} ${n}, ${two} ${m}예요.`,
    /** Years of birth, as "1990". */
    born: (a, yearA, b, yearB) => `${a} ${yearA}년생, ${b} ${yearB}년생이에요.`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer, inches, shorter, otherInches) =>
      `리치는 ${longer} ${inches}인치, ${shorter} ${otherInches}인치예요.`,
  },
};
