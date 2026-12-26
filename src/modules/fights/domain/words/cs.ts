import { plural } from '@/core/format';
import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in Czech. Same shape as `en.ts`; read its header first.
 *
 * Names arrive as they are: they can't be declined and their gender is unknown. So a name stays in the
 * nominative or after a preposition or a colon ("výhra nad Yan", "Vítěz: Yan"), and no past-tense verb agrees
 * with it ("Yan poráží", never "porazil/porazila"). The UFC's champion is "pás UFC", not "šampion/šampionka".
 * A division arrives in the nominative with a capital ("Lehká váha") and goes in lower case after a comma or
 * in brackets: "č. 3 (lehká váha)".
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

/** "1 bod", "2 body", "5 bodů": the three forms of a noun after a number. */
const count = (n: number, one: string, few: string, other: string) =>
  `${n} ${plural('cs', n, { one, few, other })}`;
const points = (n: number) => count(n, 'bod', 'body', 'bodů');
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** A division inside a sentence: "lehká váha", but "P4P, muži" stays as it is. */
const lower = (text: string) =>
  /^\p{Lu}\p{Ll}/u.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** "v 1. kole", "ve 2. kole": "ve" before druhém, třetím and čtvrtém. */
const inRound = (round: number) => `${round >= 2 && round <= 4 ? 've' : 'v'} ${round}. kole`;

/** The number a Czech reader says first: 23 starts with "dvacet", 3 129 with "tři". */
const head = (n: number): number =>
  n >= 2000
    ? head(Math.floor(n / 1000))
    : n >= 1000
      ? 0
      : n >= 100
        ? Math.floor(n / 100) * 100
        : n >= 20
          ? Math.floor(n / 10) * 10
          : n;

/** "z 5", but "ze 3", "ze 7", "ze 100": "ze" before s-, š- and a cluster (dvou, tří, čtyř, sta). */
const from = (n: number) =>
  `${[2, 3, 4, 6, 7, 13, 14, 16, 17, 30, 40, 60, 70, 100, 200, 300, 400, 600, 700].includes(head(n)) ? 'ze' : 'z'} ${n}`;

/** "v 5", but "ve 2", "ve 3", "ve 12": "ve" before a cluster (dvou, třech, čtyřech, sto). */
const inside = (n: number) =>
  `${[2, 3, 4, 12, 13, 14, 20, 30, 40, 100, 200, 300, 400].includes(head(n)) ? 've' : 'v'} ${n}`;

/** "1", "1 a 2", "1, 2 a 3". */
const list = (items: readonly string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} a ${items.at(-1)}`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'jednomyslné rozhodnutí',
  decision_split: 'dělené rozhodnutí',
  decision_majority: 'většinové rozhodnutí',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'submise',
  dq: 'diskvalifikace',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]} ${inRound(round)}`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  `Rozhodčí se neshodli ${rounds.length === 1 ? 'v kole' : 'v kolech'} ${list(rounds.map(String))}.`;

/** The UFC's own place: rank 0 holds the belt. */
const place = (rank: number) => (rank === 0 ? 'pás' : `č. ${rank}`);

/** How many judges, as the first words of a sentence. */
const JUDGES: Readonly<Record<number, string>> = {
  1: 'Jeden rozhodčí',
  2: 'Dva rozhodčí',
  3: 'Tři rozhodčí',
};

/** How many fighters had an era, with the verb that agrees. */
const HAD_ERA: Readonly<Record<number, string>> = {
  1: 'Jeden bojovník byl',
  2: 'Dva bojovníci byli',
  3: 'Tři bojovníci byli',
  4: 'Čtyři bojovníci byli',
  5: 'Pět bojovníků bylo',
  6: 'Šest bojovníků bylo',
};

const cardAtFinish = (card: CardAtFinish) => {
  if (card.kind === 'none') return '';
  if (card.kind === 'even') return ' Náš AI rozhodčí to do té doby viděl nerozhodně.';
  return ` U našeho AI rozhodčího ${card.untilThen ? 'do té doby ' : ''}vede ${card.name} po ${card.rounds} ${card.rounds === 1 ? 'kole' : 'kolech'}.`;
};

const actions = (did: RoundActions) =>
  [
    did.knockdowns > 0 && count(did.knockdowns, 'knockdown', 'knockdowny', 'knockdownů'),
    did.takedowns && `takedowny ${did.takedowns.landed} z ${did.takedowns.attempted}`,
    did.control && `kontrola ${did.control}`,
    did.submissions > 0 &&
      count(did.submissions, 'pokus o submisi', 'pokusy o submisi', 'pokusů o submisi'),
  ].filter((part) => typeof part === 'string');

export const cs: Words = {
  text: {
    /** Items of one sentence in a row: "1 a 3", "Ana, Bia a Cris". */
    list,
    /** Finished sentences, one after the other. */
    sentences: (parts) => parts.join(' '),
  },

  /** How a fighter stands, by the name the data gives it. */
  stance: {
    Orthodox: 'Ortodoxní',
    Southpaw: 'Obrácený (southpaw)',
    Switch: 'Střídavý',
    'Open Stance': 'Otevřený',
    Sideways: 'Bokem',
  },

  /** Weight classes and ranking lists, by the name the data gives them. */
  division: {
    Flyweight: 'Muší váha',
    Bantamweight: 'Bantamová váha',
    Featherweight: 'Pérová váha',
    Lightweight: 'Lehká váha',
    Welterweight: 'Velterová váha',
    Middleweight: 'Střední váha',
    'Light Heavyweight': 'Polotěžká váha',
    Heavyweight: 'Těžká váha',
    "Women's Strawweight": 'Ženská slámová váha',
    "Women's Flyweight": 'Ženská muší váha',
    "Women's Bantamweight": 'Ženská bantamová váha',
    "Women's Featherweight": 'Ženská pérová váha',
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": 'P4P, muži',
    "Women's pound for pound": 'P4P, ženy',
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: 'Smluvní váha',
    'Catch Weight': 'Smluvní váha',
    /** The early UFC: no weight limit. */
    'Open Weight': 'Bez váhového limitu',
    'Super Heavyweight': 'Supertěžká váha',
  },

  story: {
    /** Inside a sentence or after a name: "dělené rozhodnutí". */
    decision: (method) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence: "dělené rozhodnutí", "KO/TKO v 5. kole". */
    ending,
    /** The same as the first words of a line: "Dělené rozhodnutí", "KO/TKO v 5. kole". */
    endingAlone: (method, round) => capital(ending(method, round)),
    /** One line for a list of fights: "Strickland, dělené rozhodnutí", "Van, KO/TKO v 5. kole". */
    result: (winner, method, round) => `${winner}, ${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: 'Remíza',
    noContest: 'Bez výsledku',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name, score, otherScore) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead: "Nerozhodně, 28–28". */
    aiEven: (a, b) => `Nerozhodně, ${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a, b) => `${a} vs. ${b}`,

    /** The title of a fight's page. `a` and `b` in the order of the bout; `winner` and `loser` when it matters. */
    headline: {
      noContest: (a, b) => `${a} vs. ${b} končí bez vítěze`,
      draw: (a, b) => `${a} vs. ${b} končí remízou`,
      dq: (winner, loser) => `${winner} poráží ${loser} diskvalifikací`,
      koTko: (winner, loser, round) => `${winner} ukončuje ${loser} ${inRound(round)}`,
      submission: (winner, loser, round) => `${winner} ukončuje ${loser} submisí ${inRound(round)}`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a, b) => `${a} vs. ${b}: rozhodlo jediné kolo`,
      split: (a, b) => `${a} vs. ${b}: rozhodčí se neshodli`,
      majority: (winner, loser) => `${winner} těsně poráží ${loser} na dvou kartách ze tří`,
      unanimous: (winner, loser) => `${winner} poráží ${loser} na všech třech kartách`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round) =>
        `Zápas byl zastaven ${inRound(round)} a oficiálně se nepočítá ani jednomu z bojovníků.`,
      /**
       * A fight that was stopped. `detail` is how, as the data says it ("Punches", "Rear Naked Choke"; not
       * translated) or null; `time` is the clock of the last round, "4:32".
       */
      finish: (o) =>
        `${o.detail ? `${o.detail}, čas` : 'Čas'} ${o.time} ${inRound(o.round)}.${cardAtFinish(o.card)}`,
      noScores:
        'K tomuto zápasu nejsou zaznamenána žádná bodování kol, takže ukazujeme výsledek a statistiky.',
      unconfirmed:
        'Bodování kol od rozhodčích se nám nepodařilo ověřit, takže ukazujeme jen výsledek.',
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round, title) =>
        `Rozhodčí se shodli na všech kolech kromě jednoho. Rozdělilo je ${round}. kolo ${title ? 'a to rozhodlo o titulu' : 'a to rozhodlo zápas'}.`,
      agreed: 'Všichni tři rozhodčí se shodli na vítězi každého kola.',
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: 'Skončil před koncem prvního kola',
      notScored: 'Náš AI rozhodčí zápas nebodoval',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round) => `${round}. kolo: ukončení`,
      /** Every judge gave it to `name`. */
      won: (round, name) => `${round}. kolo: ${name}`,
      split: (round) => `${round}. kolo: rozhodčí se neshodli`,
      /** Nobody scored it. */
      plain: (round) => `${round}. kolo`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round, name) => `${round}. kolo: ${name} na naší kartě`,
      even: (round) => `${round}. kolo: nerozhodně`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: 'Ani jeden z bojovníků nezasáhl významným úderem.',
      sameStrikes: (landed) => `Významné údery: ${landed} na každé straně.`,
      /** `name` landed more. */
      moreStrikes: (name, landed, otherLanded) =>
        `${name} vede na významné údery ${landed}:${otherLanded}.`,
      /** At least one of the four is there. */
      actions: (name, did) => `${name}: ${list(actions(did))}.`,
      deduction: (taken, name) =>
        `${name} přichází o ${points(taken)} po zásahu ringového rozhodčího.`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges, name) =>
        `U všech ${judges === 3 ? 'tří' : judges} rozhodčích vyhrává kolo ${name}.`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides, even) =>
        `Rozhodčí: ${[...sides.map((s) => `${s.votes}× ${s.name}`), ...(even > 0 ? [`${even}× nerozhodně`] : [])].join(', ')}.`,
    },

    /** What moved our AI judge in a round, as the model names it. Lower case: it goes in a list. */
    factors: {
      'head strikes': 'údery na hlavu',
      'body strikes': 'údery na tělo',
      'leg strikes': 'údery na nohy',
      knockdowns: 'knockdowny',
      takedowns: 'takedowny',
      'control time': 'čas kontroly',
      'submissions and reversals': 'submise a přetočení',
      'non-significant strikes': 'nevýznamné údery',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        'Čisté zásahy na hlavu vidí rozhodčí nejsnáz. Spočítejte si je dřív, než začnete počítat všechny údery.',
      'body strikes':
        'Údery na tělo publikum tolik nezvednou, ale jako účinné údery se bodují taky.',
      'leg strikes':
        'Kopy na nohy bodují nejvíc, když změní soupeřův pohyb. Sledujte postoj, ne jen samotný kop.',
      knockdowns:
        'Knockdown je nejjasnější známka poškození v kole. Rozhodčí váží poškození dřív než aktivitu.',
      takedowns:
        'Takedown boduje podle toho, k čemu vede. Když vyjde, ptejte se, co bojovník nahoře s pozicí udělal.',
      'control time':
        'Držet soupeře na zemi váží nejvíc, když z toho jsou údery nebo hrozba submise. Na to se rozhodčí dívají nejdřív.',
      'submissions and reversals':
        'Pokus o submisi se počítá, když soupeře dostane do skutečného nebezpečí, i když se z něj dostane.',
      'non-significant strikes':
        'Drobné údery v klinči a na zemi se nasčítají, když se v kole nestane nic většího.',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: 'Tenhle zápas náš AI rozhodčí nebodoval. Potřebuje úplné statistiky a pětiminutová kola podle dnešních pravidel.',
      /** A decision with no official round scores. */
      unconfirmed: 'Oficiální bodování kol se nám nepodařilo ověřit, takže je tu jen naše karta.',
      /** A stopped fight: the official cards were never published. */
      notPublic: 'K tomuto zápasu není veřejná žádná oficiální karta, takže je tu jen ta naše.',
      disagreed: judgesDisagreed,
      agreed: 'Rozhodčí se shodli na vítězi každého kola.',
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o) =>
        `${o.name} přichází ${inRound(o.round)} o ${points(o.points)} po zásahu ringového rozhodčího${o.included ? ' a všechny karty tady s tím počítají' : ''}.`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was: our Elo had `me` as the favorite, as the underdog, or neither. */
    draw: {
      favorite: (me) => `Naše Elo čekalo, že ${me} vyhraje, takže remíza něco málo stojí.`,
      underdog: (me) => `Naše Elo čekalo, že ${me} prohraje, takže remíza trochu pomáhá.`,
      even: 'Naše Elo vidělo tenhle zápas jako vyrovnaný, takže remíza mění málo.',
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me) => `Naše Elo čekalo, že ${me} vyhraje, takže výhra měla menší cenu.`,
      lost: (me) => `Naše Elo čekalo, že ${me} vyhraje, takže prohra stála víc.`,
    },
    favorite: {
      won: (me) => `Naše Elo vidělo ${me} v roli favorita, takže výhra měla o něco menší cenu.`,
      lost: (me) => `Naše Elo vidělo ${me} v roli favorita, takže prohra stála o něco víc.`,
    },
    even: 'Naše Elo vidělo tenhle zápas jako vyrovnaný.',
    underdog: {
      won: (me) => `Naše Elo vidělo ${me} v roli outsidera, takže výhra měla větší cenu.`,
      lost: (me) => `Naše Elo vidělo ${me} v roli outsidera, takže prohra stála o něco méně.`,
    },
    clearUnderdog: {
      won: (me) => `Naše Elo čekalo, že ${me} prohraje, takže výhra měla mnohem větší cenu.`,
      lost: (me) => `Naše Elo čekalo, že ${me} prohraje, takže prohra stála méně.`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: 'Remíza se skoro nepočítá.',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: 'Ukončení váží víc než těsné rozhodnutí.',
      comeback: (winner) =>
        `${winner} bez ukončující akce podle statistik prohrává, takže se to počítá jako obrat, a ten váží méně.`,
      clearFinish: (winner) =>
        `${winner} vede podle statistik a zápas ukončuje: taková výhra váží nejvíc.`,
      closeFinish: (winner) =>
        `${winner} ukončuje zápas, který byl podle statistik těsný, takže váží méně než jednoznačný.`,
      oneSidedDecision: 'Bylo to jednoznačné rozhodnutí, a to váží skoro stejně jako ukončení.',
      decision: 'Rozhodnutí váží méně než jednoznačné ukončení.',
      splitDecision: 'Rozhodčí se neshodli a dělené rozhodnutí váží málo.',
      closeDecision: 'Karty rozhodčích byly těsné a těsné rozhodnutí váží méně.',
    },

    /**
     * A clear win also put the winner ahead of the loser in our ranking. `decision`: it was a unanimous
     * decision, otherwise a finish. `won`: `me` is the one who moved ahead.
     */
    passed: (o) =>
      `${o.decision ? 'Rozhodčí byli jednomyslní, takže' : 'Výhra byla jasná, takže'} ${o.me} se navíc ${o.won ? 'dostává před' : 'propadá za'} ${o.them}.`,
    newToRanking: (me) =>
      `Pro ${me} to byl jeden z prvních zápasů v našem žebříčku a první zápasy hýbou číslem víc.`,
    /** The number moved against the result of the fight. */
    otherResults:
      'Číslo reaguje i na další výsledky z toho večera a tentokrát převážily nad samotným zápasem.',
  },

  /** Headlines the home page and a fighter's page write from the data. No full stop unless it has two sentences. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner, loser) => `${winner} se právě dostává před ${loser}`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name, gain) => `${name} získává ${points(gain)}`,
    /** Next to a leader's Elo of today. */
    atBest: 'Na kariérním maximu',
    belowBest: (below) => `${points(below)} pod kariérním maximem`,
    /**
     * Our AI judge saw another winner. `votes` of the `cards` official cards had `winner` (0 when the cards
     * we have don't say); `ours` is who our AI judge had.
     */
    disagreement: (o) => {
      const judges =
        o.votes === 0
          ? 'Rozhodčí'
          : o.votes === o.cards && o.cards === 3
            ? 'Všichni tři rozhodčí'
            : (JUDGES[o.votes] ?? `${o.votes} rozhodčí`);
      return `${judges}: ${o.winner}. Náš AI rozhodčí: ${o.ours}.`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (rounds) =>
      `Kola ${list(rounds.map(String))} viděl jinak než většina rozhodčích.`,
    /**
     * One round where our AI judge and most judges differed. `story` is the text about that round (from
     * `story.round`), `sure` is 50 to 100 and `barely` says it was close to a coin flip.
     */
    differentRound: (o) =>
      `Rozdíl udělalo ${o.round}. kolo. ${o.story} U našeho AI rozhodčího ho bere ${o.name}, jistota ${o.barely ? 'jen ' : ''}${o.sure}\u00a0%.`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. `day` is "Oct 24, 2026". */
    career: {
      atPeak: (active): string => (active ? 'Na vrcholu kariéry' : 'Odchod na vrcholu kariéry'),
      belowPeak: (below, day) => `${points(below)} pod vrcholem z ${day}`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak, day) => `Vrchol: ${peak}, ${day}`,
    },
  },

  /** Who was our No. 1 of a division, year by year. "It" in the title notes is the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "3 roky v řadě, 2018–2020", "1 rok, 2021". */
    reign: (o) =>
      o.years === 1
        ? `1 rok, ${o.from}`
        : `${count(o.years, 'rok', 'roky', 'let')} v řadě, ${o.from}–${o.to}`,
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "the champion". */
    title: {
      none: 'V divizi zatím žádný titulový zápas.',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name) => `Naposledy ho vyhrál někdo jiný: ${name}.`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when =
          o.differed === o.years ? 'každý rok' : `${inside(o.differed)} ${from(o.years)} let`;
        return `Naposledy ho vyhrál někdo jiný, ${when}: ${who}.`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year) =>
        `Od roku ${year} ho naposledy vyhrál tentýž bojovník. Předtím žádný titulový zápas.`,
      /** `years` of the spell, one or more. */
      same: (years): string =>
        years === 1
          ? 'Naposledy ho vyhrál tentýž bojovník.'
          : 'Naposledy ho vyhrál tentýž bojovník, každý rok.',
    },
    /**
     * The opening line of a division's page: how many fighters had an era (three years in a row or more as
     * our No. 1), then the No. 1 of the latest year and the Elo points over our No. 2 (null with no No. 2).
     */
    summary: (o) => {
      const held =
        o.eras === 0
          ? 'Nikdo zatím nebyl naší jedničkou tři roky v řadě.'
          : `${HAD_ERA[o.eras] ?? `${o.eras} bojovníků bylo`} naší jedničkou tři roky v řadě nebo déle.`;
      if (!o.latest) return held;
      const ahead = o.latest.lead === null ? '' : `, o ${points(o.latest.lead)} před naší dvojkou`;
      return `${held} Poslední jednička je ${o.latest.name}${ahead}.`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3 (1 zápas bez výsledku)". `record` is "12–3" or "36–19–1". */
    recordWithNoContests: (record, noContests) =>
      `${record} (${count(noContests, 'zápas bez výsledku', 'zápasy bez výsledku', 'zápasů bez výsledku')})`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: 'Vše',
      title: 'Titulové zápasy',
      finishes: 'Ukončení',
      losses: 'Prohry',
    },
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day) => `Konečné Elo před koncem kariéry, po zápase ${day}`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day) => `Naše Elo po posledním započítaném zápase, ${day}`,
      /**
       * An active fighter. `afterLast`: the Elo right after the last fight, when today's is another (results
       * of past opponents keep moving it), else null. `unranked`: under three UFC fights.
       */
      active: (o) =>
        [
          `Naše Elo, zápasy do ${o.through}.`,
          o.afterLast !== null && `Hned po posledním zápase to bylo ${o.afterLast}.`,
          o.unranked && 'Zatím mimo žebříček: na ten jsou potřeba tři zápasy v UFC.',
        ]
          .filter(Boolean)
          .join(' '),
    },
  },

  /** Two fighters side by side. Say who our Elo favors, never who will win. */
  matchup: {
    /** What the reader should know before trusting the chance. */
    caveats: {
      menAndWomen: 'Muži a ženy se v UFC spolu neutkávají, takže je naše Elo neumí porovnat.',
      unrated: 'Naše Elo potřebuje od obou hodnocený zápas, takže tu žádná šance k zobrazení není.',
      weights: 'Zápasí v různých vahách a naše Elo neví nic o velikosti.',
      inactive: (name) =>
        `${name} není v UFC aktivní, takže tu je Elo po posledním započítaném zápase.`,
      newcomer: (name) =>
        `${name} je v našem žebříčku krátce, takže se číslo může ještě hodně pohnout.`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a, b) => `${a} a ${b}, vedle sebe`,
      tooClose: 'Naše Elo je nedokáže rozdělit',
      clearFavorite: (name) => `Jasný favorit: ${name}`,
      edge: (name) => `Mírnou výhodu má ${name}`,
    },
    sameElo: 'Mají stejné Elo, takže šance jsou vyrovnané.',
    /**
     * What the chance means. `ahead` has `apart` Elo points more; `share` is the chance of the one ahead,
     * 50 to 100; `coinFlip`: the two chances are almost the same.
     */
    chance: (o) =>
      [
        `${o.ahead} vede o ${count(o.apart, 'bod', 'body', 'bodů')} Elo.`,
        `Ze 100 zápasů mezi bojovníky s takovým rozdílem čeká naše Elo zhruba ${o.share} výher toho, kdo vede.`,
        ...(o.coinFlip ? ['To je skoro hod mincí.'] : []),
      ].join(' '),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: 'Mimo top 15',
      notRankedLabel: 've vlastním žebříčku UFC',
      champion: 'Pás',
      /** A place from 1 to 15. */
      place: (rank) => `Č. ${rank}`,
      /**
       * Where the value holds. `division` only when it isn't the fighter's division by our count; `others`
       * are the other divisions the UFC ranks the fighter in (rank 0 is the champion).
       */
      label: (o) =>
        [
          `${o.division ? `${lower(o.division)}, ` : ''}ve vlastním žebříčku UFC`,
          ...o.others.map((other) => `${place(other.rank)} (${lower(other.division)})`),
        ].join(', '),
    },
    /** The same place where the row already says "UFC": "Pás", "Č. 2", "Č. 1 (polotěžká váha)". */
    officialPlace: (o) =>
      `${o.rank === 0 ? 'Pás' : `Č. ${o.rank}`}${o.division ? ` (${lower(o.division)})` : ''}`,
    /** In one line: "UFC: pás", "UFC: č. 2", "UFC: č. 1 (polotěžká váha)". Rank 0 is the champion. */
    officialLine: (o) => `UFC: ${place(o.rank)}${o.division ? ` (${lower(o.division)})` : ''}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name, move) => `${name} (${move === 'joined' ? 'příchod' : 'odchod'} v tom roce)`,
    /** How long a stay lasted. */
    years: {
      span: (from, to) => `${from}–${to}`,
      /** Still there. */
      since: (year) => `Od roku ${year}`,
      /** We know when it started, not if it goes on. */
      joined: (year) => `Příchod v roce ${year}`,
      until: (year) => `Do roku ${year}`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year) => `V roce ${year}`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: 'Objem',
      defense: 'Obrana',
      accuracy: 'Přesnost',
      takedowns: 'Takedowny',
      control: 'Kontrola',
      age: 'Věk',
      reach: 'Rozpětí',
    },
    /** An average with one decimal: "5,2". */
    rate: (value) => value.toFixed(1).replace('.', ','),
    /** 0 to 1 as a whole percentage: "45 %". */
    share: (value) => `${Math.round(100 * value)}\u00a0%`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a, b) => `${a} vs. ${b}`,
    /** The distance in age, always four or more. */
    years: (years) => count(years, 'rok', 'roky', 'let'),
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches) => count(inches, 'palec', 'palce', 'palců'),
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. The
     * numbers come written with `rate` or `share`.
     */
    volume: (one, n, two, m) => `Zasazené významné údery za minutu: ${one} ${n}, ${two} ${m}.`,
    defense: (one, n, two, m) => `Inkasované významné údery za minutu: ${one} ${n}, ${two} ${m}.`,
    accuracy: (one, n, two, m) => `Přesnost významných úderů: ${one} ${n}, ${two} ${m}.`,
    takedowns: (one, n, two, m) => `Takedowny za 15 minut: ${one} ${n}, ${two} ${m}.`,
    control: (one, n, two, m) => `${one} tráví v kontrole ${n} zápasu, ${two} ${m}.`,
    /** Years of birth, as "1990". */
    born: (a, yearA, b, yearB) => `Rok narození: ${a} ${yearA}, ${b} ${yearB}.`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer, inches, shorter, otherInches) =>
      `${longer} má rozpětí ${inches}″, ${shorter} ${otherInches}″.`,
  },
};
