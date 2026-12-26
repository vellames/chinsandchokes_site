import { plural } from '@/core/format';
import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in Polish. Same shape as `en.ts`; read its header first.
 *
 * Names arrive as the data has them: they can't be declined and their gender is unknown. So a name stays in
 * the nominative, often after a colon ("Sędziowie: Yan"), and the verb next to it is in the present tense
 * ("Yan pokonuje", "Yan zyskuje"), never a past tense that agrees with a gender ("pokonał/pokonała"). The
 * UFC's champion is "pas mistrzowski", not "mistrz/mistrzyni", and a favorite is "w roli faworyta". A division
 * arrives in the nominative with a capital ("Waga lekka") and goes in lower case in brackets: "nr 3 (waga lekka)".
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

/** "1 punkt", "2 punkty", "5 punktów": the three forms of a noun after a number. */
const count = (n: number, one: string, few: string, many: string) =>
  `${n} ${plural('pl', n, { one, few, many, other: many })}`;
const points = (n: number) => count(n, 'punkt', 'punkty', 'punktów');
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** A division inside a sentence: "waga lekka", but "P4P mężczyzn" stays as it is. */
const lower = (text: string) =>
  /^[A-ZĆŁŚŹŻ][a-ząćęłńóśźż]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** "w 1. rundzie", "w 5. rundzie". */
const inRound = (round: number) => `w ${round}. rundzie`;

/** "1", "1 i 2", "1, 2 i 3". */
const list = (items: readonly string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} i ${items.at(-1)}`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'jednogłośna decyzja',
  decision_split: 'niejednogłośna decyzja',
  decision_majority: 'decyzja większościowa',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'poddanie',
  dq: 'dyskwalifikacja',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]} ${inRound(round)}`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  `Sędziowie różnili się w ocenie ${rounds.length === 1 ? 'rundy' : 'rund'} ${list(rounds.map(String))}.`;

/** The UFC's own place: rank 0 holds the belt. */
const place = (rank: number) => (rank === 0 ? 'pas mistrzowski' : `nr ${rank}`);

/** How many judges, as the first words of a line. */
const JUDGES: Readonly<Record<number, string>> = {
  1: 'Jeden sędzia',
  2: 'Dwóch sędziów',
  3: 'Trzech sędziów',
};

/** How many fighters had an era, with the verb that agrees. */
const HAD_ERA: Readonly<Record<number, string>> = {
  1: 'Jeden zawodnik był',
  2: 'Dwóch zawodników było',
  3: 'Trzech zawodników było',
  4: 'Czterech zawodników było',
  5: 'Pięciu zawodników było',
  6: 'Sześciu zawodników było',
};

const cardAtFinish = (card: CardAtFinish) => {
  if (card.kind === 'none') return '';
  if (card.kind === 'even') return ' Do tego momentu nasz sędzia AI miał remis.';
  return ` Na karcie naszego sędziego AI ${card.untilThen ? 'do tego momentu ' : ''}prowadzi ${card.name}, po ${count(card.rounds, 'rundzie', 'rundach', 'rundach')}.`;
};

const actions = (did: RoundActions) =>
  [
    did.knockdowns > 0 && count(did.knockdowns, 'nokdaun', 'nokdauny', 'nokdaunów'),
    did.takedowns && `obalenia: ${did.takedowns.landed} z ${did.takedowns.attempted}`,
    did.control && `kontrola: ${did.control}`,
    did.submissions > 0 &&
      count(did.submissions, 'próba poddania', 'próby poddania', 'prób poddania'),
  ].filter((part) => typeof part === 'string');

export const pl: Words = {
  text: {
    /** Items of one sentence in a row: "1 i 3", "Ana, Bia i Cris". */
    list,
    /** Finished sentences, one after the other. */
    sentences: (parts) => parts.join(' '),
  },

  /** How a fighter stands, by the name the data gives it. */
  stance: {
    Orthodox: 'Klasyczna',
    Southpaw: 'Odwrotna',
    Switch: 'Zmienna',
    'Open Stance': 'Otwarta',
    Sideways: 'Boczna',
  },

  /** Weight classes and ranking lists, by the name the data gives them. */
  division: {
    Flyweight: 'Waga musza',
    Bantamweight: 'Waga kogucia',
    Featherweight: 'Waga piórkowa',
    Lightweight: 'Waga lekka',
    Welterweight: 'Waga półśrednia',
    Middleweight: 'Waga średnia',
    'Light Heavyweight': 'Waga półciężka',
    Heavyweight: 'Waga ciężka',
    "Women's Strawweight": 'Waga słomkowa kobiet',
    "Women's Flyweight": 'Waga musza kobiet',
    "Women's Bantamweight": 'Waga kogucia kobiet',
    "Women's Featherweight": 'Waga piórkowa kobiet',
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": 'P4P mężczyzn',
    "Women's pound for pound": 'P4P kobiet',
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: 'Limit umowny',
    'Catch Weight': 'Limit umowny',
    /** The early UFC: no weight limit. */
    'Open Weight': 'Kategoria otwarta',
    'Super Heavyweight': 'Waga superciężka',
  },

  story: {
    /** Inside a sentence or after a name: "niejednogłośna decyzja". */
    decision: (method) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence: "niejednogłośna decyzja", "KO/TKO w 5. rundzie". */
    ending,
    /** The same as the first words of a line. */
    endingAlone: (method, round) => capital(ending(method, round)),
    /** One line for a list of fights: "Strickland, niejednogłośna decyzja", "Van, KO/TKO w 5. rundzie". */
    result: (winner, method, round) => `${winner}, ${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: 'Remis',
    noContest: 'Walka uznana za nieodbytą',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name, score, otherScore) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead. */
    aiEven: (a, b) => `Remis, ${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a, b) => `${a} vs. ${b}`,

    /** The title of a fight's page. `a` and `b` in the order of the bout; `winner` and `loser` when it matters. */
    headline: {
      noContest: (a, b) => `${a} vs. ${b}: walka bez zwycięzcy`,
      draw: (a, b) => `${a} vs. ${b}: remis`,
      dq: (winner, loser) => `${winner} pokonuje ${loser} przez dyskwalifikację`,
      koTko: (winner, loser, round) => `${winner} pokonuje ${loser} przed czasem ${inRound(round)}`,
      submission: (winner, loser, round) => `${winner} poddaje ${loser} ${inRound(round)}`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a, b) => `${a} vs. ${b}: o wszystkim zdecydowała jedna runda`,
      split: (a, b) => `${a} vs. ${b}: sędziowie podzieleni`,
      majority: (winner, loser) => `${winner} pokonuje ${loser} na dwóch z trzech kart`,
      unanimous: (winner, loser) => `${winner} pokonuje ${loser} na wszystkich trzech kartach`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round) =>
        `Walkę przerwano ${inRound(round)} i oficjalnie nie liczy się ona żadnej ze stron.`,
      /**
       * A fight that was stopped. `detail` is how, as the data says it ("Punches", "Rear Naked Choke"; not
       * translated) or null; `time` is the clock of the last round, "4:32".
       */
      finish: (o) =>
        `${o.detail ? `${o.detail}, runda` : 'Runda'} ${o.round}, ${o.time}.${cardAtFinish(o.card)}`,
      noScores:
        'Nie mamy punktacji tej walki runda po rundzie, więc pokazujemy wynik i statystyki.',
      unconfirmed:
        'Nie udało nam się potwierdzić punktacji sędziów w poszczególnych rundach, więc pokazujemy tylko wynik.',
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round, title) =>
        `Sędziowie zgodzili się we wszystkich rundach poza jedną. Runda ${round} ich podzieliła i to ona zdecydowała o ${title ? 'pasie' : 'wyniku walki'}.`,
      agreed: 'Trzej sędziowie byli zgodni, kto wygrał każdą rundę.',
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: 'Koniec przed upływem pełnej rundy',
      notScored: 'Bez punktacji naszego sędziego AI',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round) => `Runda ${round}: koniec walki`,
      /** Every judge gave it to `name`. */
      won: (round, name) => `Runda ${round}: ${name}`,
      split: (round) => `Runda ${round}: sędziowie podzieleni`,
      /** Nobody scored it. */
      plain: (round) => `Runda ${round}`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round, name) => `Runda ${round}: ${name} na naszej karcie`,
      even: (round) => `Runda ${round}: remis`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: 'Żadna ze stron nie trafiła znaczącym uderzeniem.',
      sameStrikes: (landed) => `Celnych znaczących uderzeń po równo: ${landed}.`,
      /** `name` landed more. */
      moreStrikes: (name, landed, otherLanded) =>
        `${name} ma ${count(landed, 'celne znaczące uderzenie', 'celne znaczące uderzenia', 'celnych znaczących uderzeń')}, druga strona ${otherLanded}.`,
      /** At least one of the four is there. */
      actions: (name, did) => `${name}: ${list(actions(did))}.`,
      deduction: (taken, name) => `${name} traci ${points(taken)} decyzją sędziego ringowego.`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges, name) =>
        `U ${judges === 3 ? 'wszystkich trzech sędziów' : `wszystkich sędziów (${judges})`} tę rundę wygrywa ${name}.`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides, even) =>
        `Głosy sędziów: ${[...sides.map((s) => `${s.name} ${s.votes}`), ...(even > 0 ? [`remis ${even}`] : [])].join(', ')}.`,
    },

    /** What moved our AI judge in a round, as the model names it. Lower case: it goes in a list. */
    factors: {
      'head strikes': 'uderzenia na głowę',
      'body strikes': 'uderzenia na korpus',
      'leg strikes': 'uderzenia na nogi',
      knockdowns: 'nokdauny',
      takedowns: 'obalenia',
      'control time': 'czas kontroli',
      'submissions and reversals': 'próby poddań i odwrócenia pozycji',
      'non-significant strikes': 'nieznaczące uderzenia',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        'Czyste trafienia na głowę sędzia widzi najłatwiej. Licz je najpierw, a dopiero potem wszystkie ciosy.',
      'body strikes':
        'Na ciosy na korpus publiczność reaguje ciszej, ale one też punktują jako skuteczna stójka.',
      'leg strikes':
        'Kopnięcia na nogi punktują najmocniej wtedy, gdy zmieniają sposób poruszania się rywala. Patrz na pozycję, nie tylko na samo kopnięcie.',
      knockdowns:
        'Nokdaun to najwyraźniejszy znak obrażeń w rundzie. Sędziowie oceniają obrażenia przed aktywnością.',
      takedowns:
        'Obalenie punktuje za to, do czego prowadzi. Gdy już wejdzie, zapytaj, co strona z góry zrobiła z tą pozycją.',
      'control time':
        'Trzymanie rywala na macie liczy się najbardziej, gdy prowadzi do uderzeń albo zagrożenia poddaniem. Na to sędziowie patrzą najpierw.',
      'submissions and reversals':
        'Próba poddania liczy się, gdy rywal jest naprawdę zagrożony, nawet jeśli się z niej wyrwie.',
      'non-significant strikes':
        'Drobne uderzenia w klinczu i w parterze sumują się, gdy w rundzie nie dzieje się nic większego.',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: 'Nasz sędzia AI nie punktował tej walki. Potrzebuje pełnych statystyk i pięciominutowych rund według dzisiejszych zasad.',
      /** A decision with no official round scores. */
      unconfirmed:
        'Nie udało nam się potwierdzić oficjalnej punktacji rund, więc jest tu tylko nasza karta.',
      /** A stopped fight: the official cards were never published. */
      notPublic:
        'Oficjalne karty punktowe tej walki nie zostały opublikowane, więc jest tu tylko nasza.',
      disagreed: judgesDisagreed,
      agreed: 'Sędziowie byli zgodni, kto wygrał każdą rundę.',
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o) =>
        `${o.name} traci ${o.points === 1 ? 'punkt' : points(o.points)} decyzją sędziego ringowego ${inRound(o.round)}${o.included ? ', a każda karta tutaj już to uwzględnia' : ''}.`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was: our Elo had `me` as the favorite, as the underdog, or neither. */
    draw: {
      favorite: (me) => `Nasze Elo spodziewało się, że wygra ${me}, więc remis trochę kosztuje.`,
      underdog: (me) => `Nasze Elo spodziewało się, że ${me} przegra, więc remis trochę pomaga.`,
      even: 'Według naszego Elo to była wyrównana walka, więc remis niewiele zmienia.',
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me) => `Nasze Elo spodziewało się, że wygra ${me}, więc zwycięstwo było warte mniej.`,
      lost: (me) => `Nasze Elo spodziewało się, że wygra ${me}, więc porażka kosztowała więcej.`,
    },
    favorite: {
      won: (me) =>
        `${me} w roli faworyta według naszego Elo, więc zwycięstwo było warte nieco mniej.`,
      lost: (me) =>
        `${me} w roli faworyta według naszego Elo, więc porażka kosztowała nieco więcej.`,
    },
    even: 'Według naszego Elo to była wyrównana walka.',
    underdog: {
      won: (me) => `${me} w roli underdoga według naszego Elo, więc zwycięstwo było warte więcej.`,
      lost: (me) =>
        `${me} w roli underdoga według naszego Elo, więc porażka kosztowała nieco mniej.`,
    },
    clearUnderdog: {
      won: (me) =>
        `Nasze Elo spodziewało się, że ${me} przegra, więc zwycięstwo było warte dużo więcej.`,
      lost: (me) => `Nasze Elo spodziewało się, że ${me} przegra, więc porażka kosztowała mniej.`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: 'Remis prawie się nie liczy.',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: 'Wygrana przed czasem liczy się bardziej niż bliska decyzja.',
      comeback: (winner) =>
        `Bez kończącej akcji ${winner} przegrywa w statystykach, więc wygrana liczy się jako odwrócenie losów walki, a takie jest warte mniej.`,
      clearFinish: (winner) =>
        `${winner} prowadzi w statystykach i kończy walkę przed czasem: taka wygrana liczy się najbardziej.`,
      closeFinish: (winner) =>
        `${winner} kończy przed czasem walkę wyrównaną w statystykach, więc wygrana liczy się mniej niż w jednostronnej.`,
      oneSidedDecision:
        'To była jednostronna decyzja, a taka liczy się prawie tak jak wygrana przed czasem.',
      decision: 'Decyzja liczy się mniej niż jednostronna wygrana przed czasem.',
      splitDecision: 'Sędziowie byli podzieleni, a niejednogłośna decyzja liczy się niewiele.',
      closeDecision: 'Karty punktowe były bliskie, a bliska decyzja liczy się mniej.',
    },

    /**
     * A clear win also put the winner ahead of the loser in our ranking. `decision`: it was a unanimous
     * decision, otherwise a finish. `won`: `me` is the one who moved ahead.
     */
    passed: (o) =>
      `${o.decision ? 'Sędziowie byli jednogłośni' : 'Wygrana była wyraźna'}, więc po tej walce ${o.me} jest też ${o.won ? 'wyżej' : 'niżej'} niż ${o.them}.`,
    newToRanking: (me) =>
      `${me} to nowe nazwisko w naszym rankingu, a pierwsze walki mocniej ruszają liczbę.`,
    /** The number moved against the result of the fight. */
    otherResults:
      'Liczba reaguje też na inne wyniki z tamtego wieczoru i tym razem przeważyły one samą walkę.',
  },

  /** Headlines the home page and a fighter's page write from the data. No full stop unless it has two sentences. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner, loser) => `${winner} wyprzedza ${loser}`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name, gain) => `${name} zyskuje ${points(gain)}`,
    /** Next to a leader's Elo of today. */
    atBest: 'Najwyżej w karierze',
    belowBest: (below) => `${points(below)} poniżej szczytu kariery`,
    /**
     * Our AI judge saw another winner. `votes` of the `cards` official cards had `winner` (0 when the cards
     * we have don't say); `ours` is who our AI judge had.
     */
    disagreement: (o) => {
      const judges =
        o.votes === 0
          ? 'Sędziowie'
          : o.votes === o.cards && o.cards === 3
            ? 'Wszyscy trzej sędziowie'
            : (JUDGES[o.votes] ?? count(o.votes, 'sędzia', 'sędziów', 'sędziów'));
      return `${judges}: ${o.winner}. Nasz sędzia AI: ${o.ours}.`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (rounds) =>
      `Rundy ${list(rounds.map(String))} widział inaczej niż większość sędziów.`,
    /**
     * One round where our AI judge and most judges differed. `story` is the text about that round (from
     * `story.round`), `sure` is 50 to 100 and `barely` says it was close to a coin flip.
     */
    differentRound: (o) =>
      `Różnicę zrobiła runda ${o.round}. ${o.story} U naszego sędziego AI wygrywa ją ${o.name}, z pewnością ${o.barely ? 'zaledwie ' : ''}${o.sure}%.`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. `day` is "24 paź 2026". */
    career: {
      atPeak: (active) =>
        active ? 'W najwyższym punkcie kariery' : 'Odejście w najwyższym punkcie kariery',
      belowPeak: (below, day) => `${points(below)} poniżej szczytu (${day})`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak, day) => `Szczyt: ${peak}, ${day}`,
    },
  },

  /** Who was our No. 1 of a division, year by year. "It" in the title notes is the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "3 lata z rzędu, 2018–2020", "1 rok, 2021". */
    reign: (o) =>
      o.years === 1
        ? `1 rok, ${o.from}`
        : `${count(o.years, 'rok', 'lata', 'lat')} z rzędu, ${o.from}–${o.to}`,
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "the champion". */
    title: {
      none: 'W tej kategorii nie było jeszcze walki o pas.',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name) => `Ostatnią wygraną w walce o pas ma wtedy na koncie ${name}.`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when = o.differed === o.years ? 'w każdym roku' : `w ${o.differed} z ${o.years} lat`;
        return `Ostatnią wygraną w walce o pas ma wtedy na koncie ktoś inny ${when}: ${who}.`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year) =>
        `Od ${year} r. ostatnią wygraną w walce o pas ma na koncie ta sama osoba. Wcześniej walk o pas nie było.`,
      /** `years` of the spell, one or more. */
      same: (years) =>
        years === 1
          ? 'Ostatnią wygraną w walce o pas ma wtedy na koncie ta sama osoba.'
          : 'Ostatnią wygraną w walce o pas ma wtedy na koncie ta sama osoba, w każdym roku.',
    },
    /**
     * The opening line of a division's page: how many fighters had an era (three years in a row or more as
     * our No. 1), then the No. 1 of the latest year and the Elo points over our No. 2 (null with no No. 2).
     */
    summary: (o) => {
      const fighters = HAD_ERA[o.eras] ?? `${o.eras} zawodników było`;
      const held =
        o.eras === 0
          ? 'Nikt nie był jeszcze naszym nr 1 przez trzy lata z rzędu.'
          : `${fighters} naszym nr 1 przez trzy lata z rzędu lub dłużej.`;
      if (!o.latest) return held;
      const ahead = o.latest.lead === null ? '' : `, ${points(o.latest.lead)} przed naszym nr 2`;
      return `${held} Ostatni nr 1 to ${o.latest.name}${ahead}.`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3 (1 NC)", as Polish fans write a no contest in a record. */
    recordWithNoContests: (record, noContests) => `${record} (${noContests} NC)`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: 'Wszystkie',
      title: 'O pas',
      finishes: 'Przed czasem',
      losses: 'Porażki',
    },
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day) => `Końcowe Elo przed zakończeniem kariery, po walce (${day})`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day) => `Nasze Elo po ostatniej walce, która się liczyła (${day})`,
      /**
       * An active fighter. `afterLast`: the Elo right after the last fight, when today's is another (results
       * of past opponents keep moving it), else null. `unranked`: under three UFC fights.
       */
      active: (o) =>
        [
          `Nasze Elo, stan po walkach do: ${o.through}.`,
          o.afterLast !== null && `Tuż po ostatniej walce wynosiło ${o.afterLast}.`,
          o.unranked && 'Jeszcze poza rankingiem: do tego potrzeba trzech walk w UFC.',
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
        'Kobiety i mężczyźni nigdy nie walczą ze sobą w UFC, więc nasze Elo nie potrafi ich porównać.',
      unrated:
        'Nasze Elo potrzebuje ocenionej walki po obu stronach, więc nie ma tu szansy do pokazania.',
      weights: 'Walczą w różnych wagach, a nasze Elo nic nie wie o gabarytach.',
      inactive: (name) =>
        `${name} nie walczy obecnie w UFC, więc używamy Elo po ostatniej walce, która się liczyła.`,
      newcomer: (name) =>
        `${name} to nowe nazwisko w naszym rankingu, więc liczba może się jeszcze mocno zmienić.`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a, b) => `${a} i ${b}, liczby obok siebie`,
      tooClose: 'Nasze Elo nie potrafi ich rozdzielić',
      clearFavorite: (name) => `${name} w roli wyraźnego faworyta`,
      edge: (name) => `Lekka przewaga: ${name}`,
    },
    sameElo: 'Mają takie samo Elo, więc szanse są równe.',
    /**
     * What the chance means. `ahead` has `apart` Elo points more; `share` is the chance of the one ahead,
     * 50 to 100; `coinFlip`: the two chances are almost the same.
     */
    chance: (o) =>
      [
        `${o.ahead} ma o ${points(o.apart)} Elo więcej.`,
        `Na 100 walk przy takiej różnicy nasze Elo spodziewa się około ${o.share} wygranych wyżej notowanej strony.`,
        ...(o.coinFlip ? ['To prawie rzut monetą.'] : []),
      ].join(' '),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: 'Poza rankingiem',
      notRankedLabel: 'w top 15 samego UFC',
      champion: 'Pas mistrzowski',
      /** A place from 1 to 15. */
      place: (rank) => `Nr ${rank}`,
      /**
       * Where the value holds. `division` only when it isn't the fighter's division by our count; `others`
       * are the other divisions the UFC ranks the fighter in (rank 0 is the champion).
       */
      label: (o) =>
        [
          `${o.division ? `${lower(o.division)}, ` : ''}w rankingu samego UFC`,
          ...o.others.map((other) => `${place(other.rank)} (${lower(other.division)})`),
        ].join(', '),
    },
    /** The same place where the row already says "UFC": "Pas mistrzowski", "Nr 2", "Nr 1 (waga półciężka)". */
    officialPlace: (o) =>
      `${o.rank === 0 ? 'Pas mistrzowski' : `Nr ${o.rank}`}${o.division ? ` (${lower(o.division)})` : ''}`,
    /** In one line: "UFC: pas mistrzowski", "UFC: nr 2", "UFC: nr 1 (waga półciężka)". Rank 0 is the champion. */
    officialLine: (o) => `UFC: ${place(o.rank)}${o.division ? ` (${lower(o.division)})` : ''}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name, move) =>
      `${name} (${move === 'joined' ? 'przyjście' : 'odejście'} w tym samym roku)`,
    /** How long a stay lasted. */
    years: {
      span: (from, to) => `${from}–${to}`,
      /** Still there. */
      since: (year) => `Od ${year} r.`,
      /** We know when it started, not if it goes on. */
      joined: (year) => `Przyjście w ${year} r.`,
      until: (year) => `Do ${year} r.`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year) => `W klubie w ${year} r.`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: 'Aktywność',
      defense: 'Obrona',
      accuracy: 'Celność',
      takedowns: 'Obalenia',
      control: 'Kontrola',
      age: 'Wiek',
      reach: 'Zasięg',
    },
    /** An average with one decimal: "5,2". */
    rate: (value) => value.toFixed(1).replace('.', ','),
    /** 0 to 1 as a whole percentage: "45%". */
    share: (value) => `${Math.round(100 * value)}%`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a, b) => `${a} wobec ${b}`,
    /** The distance in age, always four or more. */
    years: (years) => count(years, 'rok', 'lata', 'lat'),
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches) => count(inches, 'cal', 'cale', 'cali'),
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. The
     * numbers come written with `rate` or `share`. A number with a decimal takes the genitive singular.
     */
    volume: (one, n, two, m) => `${one} trafia ${n} znaczącego uderzenia na minutę, ${two} – ${m}.`,
    defense: (one, n, two, m) =>
      `${one} przyjmuje ${n} znaczącego uderzenia na minutę, ${two} – ${m}.`,
    accuracy: (one, n, two, m) =>
      `${one} trafia ${n} wyprowadzonych znaczących uderzeń, ${two} – ${m}.`,
    takedowns: (one, n, two, m) => `${one} notuje ${n} obalenia na 15 minut, ${two} – ${m}.`,
    control: (one, n, two, m) => `${one} ma kontrolę przez ${n} czasu walki, ${two} – ${m}.`,
    /** Years of birth, as "1990". */
    born: (a, yearA, b, yearB) => `${a} – rocznik ${yearA}, ${b} – ${yearB}.`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer, inches, shorter, otherInches) =>
      `${longer} ma ${inches}″ zasięgu, ${shorter} – ${otherInches}″.`,
  },
};
