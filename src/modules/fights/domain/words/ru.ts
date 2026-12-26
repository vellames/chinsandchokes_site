import { plural } from '@/core/format';
import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in Russian. Same shape as `en.ts`; read its header first.
 *
 * Names arrive in Latin letters: they can't be declined and their gender is unknown. So a name stays in the
 * nominative or after a preposition ("победа над Yan", "у Yan"), and no past-tense verb agrees with it
 * ("Yan побеждает", "Yan — фаворит", never "победил/победила"). The UFC's champion is "пояс UFC", not
 * "чемпион/чемпионка". A division arrives in the nominative with a capital ("Лёгкий вес") and goes in lower
 * case after a comma or in brackets: "№ 3 (лёгкий вес)".
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

/** "1 очко", "2 очка", "5 очков": the three forms of a noun after a number. */
const count = (n: number, one: string, few: string, many: string) =>
  `${n} ${plural('ru', n, { one, few, many, other: few })}`;
const points = (n: number) => count(n, 'очко', 'очка', 'очков');
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** A division inside a sentence: "лёгкий вес", but "P4P, мужчины" stays as it is. */
const lower = (text: string) =>
  /^[А-ЯЁ][а-яё]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** "в 1-м раунде", "во 2-м раунде". */
const inRound = (round: number) => `${round === 2 ? 'во' : 'в'} ${round}-м раунде`;

/** "1", "1 и 2", "1, 2 и 3". */
const list = (items: readonly string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} и ${items.at(-1)}`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'единогласное решение',
  decision_split: 'раздельное решение',
  decision_majority: 'решение большинства',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'сабмишен',
  dq: 'дисквалификация',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]} ${inRound(round)}`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  `Судьи разошлись в ${rounds.length === 1 ? 'раунде' : 'раундах'} ${list(rounds.map(String))}.`;

/** The UFC's own place: rank 0 holds the belt. */
const place = (rank: number) => (rank === 0 ? 'пояс' : `№ ${rank}`);

/** How many judges, as the first words of a sentence. */
const JUDGES: Readonly<Record<number, string>> = {
  1: 'Один судья',
  2: 'Двое судей',
  3: 'Трое судей',
};

/** How many fighters had an era, with the verb that agrees. */
const HAD_ERA: Readonly<Record<number, string>> = {
  1: 'Один боец был',
  2: 'Два бойца были',
  3: 'Три бойца были',
  4: 'Четыре бойца были',
  5: 'Пять бойцов были',
  6: 'Шесть бойцов были',
};

const cardAtFinish = (card: CardAtFinish) => {
  if (card.kind === 'none') return '';
  if (card.kind === 'even') return ' До этого момента у нашего ИИ-судьи было поровну.';
  return ` У нашего ИИ-судьи ${card.untilThen ? 'до этого момента ' : ''}впереди ${card.name}, после ${count(card.rounds, 'раунда', 'раундов', 'раундов')}.`;
};

const actions = (did: RoundActions) =>
  [
    did.knockdowns > 0 && count(did.knockdowns, 'нокдаун', 'нокдауна', 'нокдаунов'),
    did.takedowns && `тейкдауны ${did.takedowns.landed} из ${did.takedowns.attempted}`,
    did.control && `контроль ${did.control}`,
    did.submissions > 0 &&
      count(did.submissions, 'попытка сабмишена', 'попытки сабмишена', 'попыток сабмишена'),
  ].filter((part) => typeof part === 'string');

export const ru: Words = {
  text: {
    /** Items of one sentence in a row: "1 и 3", "Ana, Bia и Cris". */
    list,
    /** Finished sentences, one after the other. */
    sentences: (parts) => parts.join(' '),
  },

  /** How a fighter stands, by the name the data gives it. */
  stance: {
    Orthodox: 'Правша',
    Southpaw: 'Левша',
    Switch: 'Обе стойки',
    'Open Stance': 'Открытая',
    Sideways: 'Боковая',
  },

  /** Weight classes and ranking lists, by the name the data gives them. */
  division: {
    Flyweight: 'Наилегчайший вес',
    Bantamweight: 'Легчайший вес',
    Featherweight: 'Полулёгкий вес',
    Lightweight: 'Лёгкий вес',
    Welterweight: 'Полусредний вес',
    Middleweight: 'Средний вес',
    'Light Heavyweight': 'Полутяжёлый вес',
    Heavyweight: 'Тяжёлый вес',
    "Women's Strawweight": 'Женский минимальный вес',
    "Women's Flyweight": 'Женский наилегчайший вес',
    "Women's Bantamweight": 'Женский легчайший вес',
    "Women's Featherweight": 'Женский полулёгкий вес',
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": 'P4P, мужчины',
    "Women's pound for pound": 'P4P, женщины',
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: 'Промежуточный вес',
    'Catch Weight': 'Промежуточный вес',
    /** The early UFC: no weight limit. */
    'Open Weight': 'Открытый вес',
    'Super Heavyweight': 'Супертяжёлый вес',
  },

  story: {
    /** Inside a sentence or after a name: "раздельное решение". */
    decision: (method) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence: "раздельное решение", "KO/TKO в 5-м раунде". */
    ending,
    /** The same as the first words of a line. */
    endingAlone: (method, round) => capital(ending(method, round)),
    /** One line for a list of fights: "Strickland, раздельное решение", "Van, KO/TKO в 5-м раунде". */
    result: (winner, method, round) => `${winner}, ${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: 'Ничья',
    noContest: 'Несостоявшийся бой',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name, score, otherScore) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead. */
    aiEven: (a, b) => `Поровну, ${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a, b) => `${a} vs ${b}`,

    /** The title of a fight's page. `a` and `b` in the order of the bout; `winner` and `loser` when it matters. */
    headline: {
      noContest: (a, b) => `${a} vs ${b}: бой без победителя`,
      draw: (a, b) => `${a} vs ${b}: ничья`,
      dq: (winner, loser) => `${winner} побеждает ${loser} дисквалификацией`,
      koTko: (winner, loser, round) => `${winner} досрочно побеждает ${loser} ${inRound(round)}`,
      submission: (winner, loser, round) =>
        `${winner} заставляет ${loser} сдаться ${inRound(round)}`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a, b) => `${a} vs ${b}: всё решил один раунд`,
      split: (a, b) => `${a} vs ${b}: судьи разошлись`,
      majority: (winner, loser) => `${winner} побеждает ${loser} по двум запискам из трёх`,
      unanimous: (winner, loser) => `${winner} побеждает ${loser} по всем трём запискам`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round) =>
        `Бой остановили ${inRound(round)}, и официально он не идёт в счёт ни одному из бойцов.`,
      /**
       * A fight that was stopped. `detail` is how, as the data says it ("Punches", "Rear Naked Choke"; not
       * translated) or null; `time` is the clock of the last round, "4:32".
       */
      finish: (o) =>
        `${o.detail ? `${o.detail}, раунд` : 'Раунд'} ${o.round}, ${o.time}.${cardAtFinish(o.card)}`,
      noScores:
        'Оценок по раундам для этого боя в данных нет, поэтому мы показываем результат и статистику.',
      unconfirmed:
        'Нам не удалось подтвердить оценки судей по раундам, поэтому мы показываем только результат.',
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round, title) =>
        `Судьи сошлись во всех раундах, кроме одного. Раунд ${round} их разделил, и он решил ${title ? 'судьбу титула' : 'бой'}.`,
      agreed: 'Трое судей сошлись в том, кто выиграл каждый раунд.',
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: 'Закончился раньше полного раунда',
      notScored: 'Наш ИИ-судья его не оценивал',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round) => `Раунд ${round}: финиш`,
      /** Every judge gave it to `name`. */
      won: (round, name) => `Раунд ${round}: ${name}`,
      split: (round) => `Раунд ${round}: судьи разошлись`,
      /** Nobody scored it. */
      plain: (round) => `Раунд ${round}`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round, name) => `Раунд ${round}: ${name} по нашей записке`,
      even: (round) => `Раунд ${round}: поровну`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: 'Ни один из бойцов не попал акцентированным ударом.',
      sameStrikes: (landed) => `Акцентированных ударов в цель поровну: ${landed}.`,
      /** `name` landed more. */
      moreStrikes: (name, landed, otherLanded) =>
        `У ${name} ${count(landed, 'акцентированный удар', 'акцентированных удара', 'акцентированных ударов')} в цель против ${otherLanded}.`,
      /** At least one of the four is there. */
      actions: (name, did) => `${name}: ${list(actions(did))}.`,
      deduction: (taken, name) => `Рефери снял ${points(taken)} с ${name}.`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges, name) =>
        `${judges === 3 ? 'Все трое судей' : `Все судьи (${judges})`} отдали раунд ${name}.`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides, even) =>
        `Судьи: ${[...sides.map((s) => `${s.votes} за ${s.name}`), ...(even > 0 ? [`${even} — поровну`] : [])].join(', ')}.`,
    },

    /** What moved our AI judge in a round, as the model names it. Lower case: it goes in a list. */
    factors: {
      'head strikes': 'удары в голову',
      'body strikes': 'удары по корпусу',
      'leg strikes': 'удары по ногам',
      knockdowns: 'нокдауны',
      takedowns: 'тейкдауны',
      'control time': 'время контроля',
      'submissions and reversals': 'попытки сабмишенов и перевороты',
      'non-significant strikes': 'неакцентированные удары',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        'Чистые попадания в голову судье заметить проще всего. Считайте сначала их, а уже потом общее число ударов.',
      'body strikes':
        'На удары по корпусу зал реагирует тише, но они тоже идут в зачёт как эффективная ударная работа.',
      'leg strikes':
        'Лоу-кики приносят больше всего, когда меняют то, как двигается соперник. Смотрите на стойку, а не только на сам удар.',
      knockdowns:
        'Нокдаун — самый явный признак урона в раунде. Судьи оценивают урон раньше, чем активность.',
      takedowns:
        'Тейкдаун ценен тем, к чему он приводит. После него спросите себя, что боец сверху сделал с этой позицией.',
      'control time':
        'Удержание соперника в партере значит больше всего, когда ведёт к ударам или угрозе сабмишена. Судьи смотрят на это в первую очередь.',
      'submissions and reversals':
        'Попытка сабмишена идёт в зачёт, когда ставит соперника в настоящую опасность, даже если он выбрался.',
      'non-significant strikes':
        'Мелкие удары в клинче и в партере набирают вес, когда ничего более крупного в раунде не происходит.',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: 'Наш ИИ-судья не оценивал этот бой. Ему нужны полная статистика и пятиминутные раунды по нынешним правилам.',
      /** A decision with no official round scores. */
      unconfirmed:
        'Нам не удалось подтвердить официальные оценки по раундам, поэтому здесь только наша записка.',
      /** A stopped fight: the official cards were never published. */
      notPublic: 'Официальных записок этого боя в открытом доступе нет, поэтому здесь только наша.',
      disagreed: judgesDisagreed,
      agreed: 'Судьи сошлись в том, кто выиграл каждый раунд.',
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o) =>
        `Рефери снял ${o.points === 1 ? 'очко' : points(o.points)} с ${o.name} ${inRound(o.round)}${o.included ? ', и во всех записках здесь это учтено' : ''}.`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was: our Elo had `me` as the favorite, as the underdog, or neither. */
    draw: {
      favorite: (me) => `Наш Elo ждал, что победит ${me}, так что ничья немного отнимает.`,
      underdog: (me) => `Наш Elo ждал, что ${me} проиграет, так что ничья немного добавляет.`,
      even: 'По нашему Elo шансы в этом бою были равны, так что ничья мало что меняет.',
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me) => `Наш Elo ждал, что победит ${me}, так что победа принесла меньше.`,
      lost: (me) => `Наш Elo ждал, что победит ${me}, так что поражение обошлось дороже.`,
    },
    favorite: {
      won: (me) => `${me} — фаворит по нашему Elo, так что победа принесла чуть меньше.`,
      lost: (me) => `${me} — фаворит по нашему Elo, так что поражение обошлось чуть дороже.`,
    },
    even: 'По нашему Elo шансы в этом бою были равны.',
    underdog: {
      won: (me) => `${me} — андердог по нашему Elo, так что победа принесла больше.`,
      lost: (me) => `${me} — андердог по нашему Elo, так что поражение обошлось чуть дешевле.`,
    },
    clearUnderdog: {
      won: (me) => `Наш Elo ждал, что ${me} проиграет, так что победа принесла намного больше.`,
      lost: (me) => `Наш Elo ждал, что ${me} проиграет, так что поражение обошлось дешевле.`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: 'Ничья почти не идёт в счёт.',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: 'Досрочная победа весит больше, чем близкое решение.',
      comeback: (winner) =>
        `${winner} — позади по статистике, если не считать финальную серию, так что победа засчитана как камбэк, а он весит меньше.`,
      clearFinish: (winner) =>
        `${winner} — впереди по статистике и с досрочной победой: такие победы весят больше всего.`,
      closeFinish: (winner) =>
        `У ${winner} досрочная победа в бою, равном по статистике, так что она весит меньше, чем в одностороннем.`,
      oneSidedDecision: 'Решение было односторонним, а оно весит почти как досрочная победа.',
      decision: 'Решение весит меньше, чем односторонняя досрочная победа.',
      splitDecision: 'Судьи разошлись, а раздельное решение весит мало.',
      closeDecision: 'Счёт в записках был близким, а близкое решение весит меньше.',
    },

    /**
     * A clear win also put the winner ahead of the loser in our ranking. `decision`: it was a unanimous
     * decision, otherwise a finish. `won`: `me` is the one who moved ahead.
     */
    passed: (o) =>
      `${o.decision ? 'Судьи были единогласны' : 'Победа была уверенной'}, поэтому после боя ${o.me} ещё и ${o.won ? 'выше' : 'ниже'}, чем ${o.them}.`,
    newToRanking: (me) => `${me} — новое имя в нашем рейтинге, а первые бои двигают число сильнее.`,
    /** The number moved against the result of the fight. */
    otherResults:
      'Число реагирует и на другие результаты того вечера, и на этот раз они перевесили сам бой.',
  },

  /** Headlines the home page and a fighter's page write from the data. No full stop unless it has two sentences. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner, loser) => `${winner} обходит ${loser}`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name, gain) => `${name} прибавляет ${points(gain)}`,
    /** Next to a leader's Elo of today. */
    atBest: 'На пике карьеры',
    belowBest: (below) => `На ${points(below)} ниже пика карьеры`,
    /**
     * Our AI judge saw another winner. `votes` of the `cards` official cards had `winner` (0 when the cards
     * we have don't say); `ours` is who our AI judge had.
     */
    disagreement: (o) => {
      const judges =
        o.votes === 0
          ? 'Судьи'
          : o.votes === o.cards && o.cards === 3
            ? 'Все трое судей'
            : (JUDGES[o.votes] ?? count(o.votes, 'судья', 'судьи', 'судей'));
      return `${judges} — за ${o.winner}. Наш ИИ-судья — за ${o.ours}.`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (rounds) =>
      `Раунды ${list(rounds.map(String))} он увидел не так, как большинство судей.`,
    /**
     * One round where our AI judge and most judges differed. `story` is the text about that round (from
     * `story.round`), `sure` is 50 to 100 and `barely` says it was close to a coin flip.
     */
    differentRound: (o) =>
      `Разница — в раунде ${o.round}. ${o.story} Наш ИИ-судья отдал его ${o.name} и был уверен ${o.barely ? 'всего ' : ''}на ${o.sure}%.`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. `day` is "Oct 24, 2026". */
    career: {
      atPeak: (active) => (active ? 'На высшей точке карьеры' : 'Уход на высшей точке карьеры'),
      belowPeak: (below, day) => `На ${points(below)} ниже пика (${day})`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak, day) => `Пик: ${peak}, ${day}`,
    },
  },

  /** Who was our No. 1 of a division, year by year. "It" in the title notes is the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "3 года подряд, 2018–2020", "1 год, 2021". */
    reign: (o) =>
      o.years === 1
        ? `1 год, ${o.from}`
        : `${count(o.years, 'год', 'года', 'лет')} подряд, ${o.from}–${o.to}`,
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "the champion". */
    title: {
      none: 'В дивизионе ещё не было титульных боёв.',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name) => `Победа за ${name}.`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when = o.differed === o.years ? 'каждый год' : `в ${o.differed} из ${o.years} лет`;
        return `Победа за другим бойцом ${when}: ${who}.`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year) =>
        `С ${year} года победа за тем же бойцом. До этого титульных боёв не было.`,
      /** `years` of the spell, one or more. */
      same: (years) =>
        years === 1 ? 'Победа за тем же бойцом.' : 'Победа за тем же бойцом, каждый год.',
    },
    /**
     * The opening line of a division's page: how many fighters had an era (three years in a row or more as
     * our No. 1), then the No. 1 of the latest year and the Elo points over our No. 2 (null with no No. 2).
     */
    summary: (o) => {
      const fighters =
        HAD_ERA[o.eras] ??
        `${count(o.eras, 'боец', 'бойца', 'бойцов')} ${plural('ru', o.eras, { one: 'был', other: 'были' })}`;
      const held =
        o.eras === 0
          ? 'Пока никто не был нашим № 1 три года подряд.'
          : `${fighters} нашим № 1 три года подряд или дольше.`;
      if (!o.latest) return held;
      const ahead =
        o.latest.lead === null ? '' : `, на ${points(o.latest.lead)} впереди нашего № 2`;
      return `${held} Последний № 1 — ${o.latest.name}${ahead}.`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3 (1 несостоявшийся бой)". */
    recordWithNoContests: (record, noContests) =>
      `${record} (${count(noContests, 'несостоявшийся бой', 'несостоявшихся боя', 'несостоявшихся боёв')})`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: 'Все',
      title: 'Титульные',
      finishes: 'Досрочные',
      losses: 'Поражения',
    },
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day) => `Итоговый Elo перед завершением карьеры, после боя ${day}`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day) => `Наш Elo после последнего боя, который пошёл в счёт, ${day}`,
      /**
       * An active fighter. `afterLast`: the Elo right after the last fight, when today's is another (results
       * of past opponents keep moving it), else null. `unranked`: under three UFC fights.
       */
      active: (o) =>
        [
          `Наш Elo, бои по ${o.through}.`,
          o.afterLast !== null && `Сразу после последнего боя было ${o.afterLast}.`,
          o.unranked && 'Пока вне рейтинга: для него нужны три боя в UFC.',
        ]
          .filter(Boolean)
          .join(' '),
    },
  },

  /** Two fighters side by side. Say who our Elo favors, never who will win. */
  matchup: {
    /** What the reader should know before trusting the chance. */
    caveats: {
      menAndWomen:
        'Мужчины и женщины в UFC друг с другом не дерутся, так что наш Elo не может их сравнить.',
      unrated:
        'Нашему Elo нужен хотя бы один рейтинговый бой у каждого, так что шанс показать нельзя.',
      weights: 'Они дерутся в разных весах, а наш Elo ничего не знает о габаритах.',
      inactive: (name) =>
        `${name} сейчас не выступает в UFC, так что здесь взят Elo после последнего боя, который пошёл в счёт.`,
      newcomer: (name) =>
        `${name} — новое имя в нашем рейтинге, так что число ещё может сильно измениться.`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a, b) => `${a} и ${b}: сравнение по цифрам`,
      tooClose: 'Наш Elo не может их разделить',
      clearFavorite: (name) => `${name} — явный фаворит`,
      edge: (name) => `Небольшой перевес у ${name}`,
    },
    sameElo: 'У них одинаковый Elo, так что шансы равны.',
    /**
     * What the chance means. `ahead` has `apart` Elo points more; `share` is the chance of the one ahead,
     * 50 to 100; `coinFlip`: the two chances are almost the same.
     */
    chance: (o) =>
      [
        `${o.ahead} впереди на ${points(o.apart)} Elo.`,
        `Из 100 боёв между бойцами с такой разницей наш Elo ждёт, что тот, кто впереди, выиграет примерно ${o.share}.`,
        ...(o.coinFlip ? ['Это почти подбрасывание монетки.'] : []),
      ].join(' '),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: 'Вне рейтинга',
      notRankedLabel: 'в топ-15 самого UFC',
      champion: 'Пояс',
      /** A place from 1 to 15. */
      place: (rank) => `№ ${rank}`,
      /**
       * Where the value holds. `division` only when it isn't the fighter's division by our count; `others`
       * are the other divisions the UFC ranks the fighter in (rank 0 is the champion).
       */
      label: (o) =>
        [
          `${o.division ? `${lower(o.division)}, ` : ''}в рейтинге самого UFC`,
          ...o.others.map((other) => `${place(other.rank)} (${lower(other.division)})`),
        ].join(', '),
    },
    /** The same place where the row already says "UFC": "Пояс", "№ 2", "№ 1 (полутяжёлый вес)". */
    officialPlace: (o) =>
      `${o.rank === 0 ? 'Пояс' : `№ ${o.rank}`}${o.division ? ` (${lower(o.division)})` : ''}`,
    /** In one line: "UFC: пояс", "UFC: № 2", "UFC: № 1 (полутяжёлый вес)". Rank 0 is the champion. */
    officialLine: (o) => `UFC: ${place(o.rank)}${o.division ? ` (${lower(o.division)})` : ''}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name, move) => `${name} (${move === 'joined' ? 'приход' : 'уход'} в том же году)`,
    /** How long a stay lasted. */
    years: {
      span: (from, to) => `${from}–${to}`,
      /** Still there. */
      since: (year) => `С ${year} года`,
      /** We know when it started, not if it goes on. */
      joined: (year) => `Приход в ${year} году`,
      until: (year) => `До ${year} года`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year) => `В зале в ${year} году`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: 'Объём',
      defense: 'Защита',
      accuracy: 'Точность',
      takedowns: 'Тейкдауны',
      control: 'Контроль',
      age: 'Возраст',
      reach: 'Размах',
    },
    /** An average with one decimal: "5,2". */
    rate: (value) => value.toFixed(1).replace('.', ','),
    /** 0 to 1 as a whole percentage: "45%". */
    share: (value) => `${Math.round(100 * value)}%`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a, b) => `${a} против ${b}`,
    /** The distance in age, always four or more. */
    years: (years) => count(years, 'год', 'года', 'лет'),
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches) => count(inches, 'дюйм', 'дюйма', 'дюймов'),
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. The
     * numbers come written with `rate` or `share`. A number with a decimal takes the genitive singular.
     */
    volume: (one, n, two, m) =>
      `${one} доносит до цели ${n} акцентированного удара в минуту, ${two} — ${m}.`,
    defense: (one, n, two, m) =>
      `${one} пропускает ${n} акцентированного удара в минуту, ${two} — ${m}.`,
    accuracy: (one, n, two, m) =>
      `У ${one} до цели доходит ${n} выброшенных акцентированных ударов, у ${two} — ${m}.`,
    takedowns: (one, n, two, m) => `${one} проводит ${n} тейкдауна за 15 минут, ${two} — ${m}.`,
    control: (one, n, two, m) => `${one} контролирует соперника ${n} времени боя, ${two} — ${m}.`,
    /** Years of birth, as "1990". */
    born: (a, yearA, b, yearB) => `${a} — ${yearA} года рождения, ${b} — ${yearB}.`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer, inches, shorter, otherInches) =>
      `У ${longer} размах рук ${inches}″, у ${shorter} — ${otherInches}″.`,
  },
};
