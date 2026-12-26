import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in Italian. Same shape as `en.ts` (`Words`); read its header first.
 *
 * Italian notes:
 * - A fighter's name says nothing about gender, so no sentence with a name uses a participle or an adjective
 *   that agrees with it ("è stato", "favorito"): it is phrased with "avere" or around the fight instead.
 * - The holder of a belt is "titolo", never "campione/campionessa", for the same reason.
 * - A percentage or a day takes an article that changes before 1, 8 and 11 ("il 45%", "l'8%", "del 9 mag",
 *   "dell'8 mag"): see `il`, `al` and `del`.
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const points = (n: number) => count(n, 'punto', 'punti');
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "1", "1 e 2", "1, 2 e 3". */
const list = (items: readonly string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} e ${items.at(-1)}`;

/** Before "1", "8", "11" and "80" to "89" the article loses its vowel: "l'8%", "dell'11 mag 2026". */
const elided = (text: string) => /^(1|11|8\d*)(\D|$)/.test(text);
/** A percentage with its article: "il 45%", "l'8%". */
const il = (text: string) => (elided(text) ? `l'${text}` : `il ${text}`);
/** "al 62%", "all'80%", "al 9 mag 2026", "all'8 mag 2026". */
const al = (text: string) => (elided(text) ? `all'${text}` : `al ${text}`);
/** "del 9 mag 2026", "dell'8 mag 2026". */
const del = (text: string) => (elided(text) ? `dell'${text}` : `del ${text}`);

/** "nei pesi leggeri"; a list that isn't a weight class goes in brackets. */
const inDivision = (division: string) =>
  /^pesi /i.test(division) ? `nei ${division.toLowerCase()}` : `(${division})`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'decisione unanime',
  decision_split: 'decisione non unanime',
  decision_majority: 'decisione a maggioranza',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'sottomissione',
  dq: 'squalifica',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]} al round ${round}`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  `I giudici non erano d'accordo ${rounds.length === 1 ? 'sul round' : 'sui round'} ${list(rounds.map(String))}.`;

/** Rank 0 is the holder of the belt. */
const place = (rank: number) => (rank === 0 ? 'titolo' : `n. ${rank}`);

const COUNT: Readonly<Record<number, string>> = {
  1: 'Un',
  2: 'Due',
  3: 'Tre',
  4: 'Quattro',
  5: 'Cinque',
  6: 'Sei',
};

export const it: Words = {
  text: {
    list,
    sentences: (parts: readonly string[]) => parts.join(' '),
  },

  stance: {
    Orthodox: 'Ortodossa',
    Southpaw: 'Mancina',
    Switch: 'Switch',
    'Open Stance': 'Aperta',
    Sideways: 'Laterale',
  },

  division: {
    Flyweight: 'Pesi mosca',
    Bantamweight: 'Pesi gallo',
    Featherweight: 'Pesi piuma',
    Lightweight: 'Pesi leggeri',
    Welterweight: 'Pesi welter',
    Middleweight: 'Pesi medi',
    'Light Heavyweight': 'Pesi massimi leggeri',
    Heavyweight: 'Pesi massimi',
    "Women's Strawweight": 'Pesi paglia femminili',
    "Women's Flyweight": 'Pesi mosca femminili',
    "Women's Bantamweight": 'Pesi gallo femminili',
    "Women's Featherweight": 'Pesi piuma femminili',
    "Men's pound for pound": 'Pound for pound maschile',
    "Women's pound for pound": 'Pound for pound femminile',
    Catchweight: 'Catchweight',
    'Catch Weight': 'Catchweight',
    'Open Weight': 'Open weight',
    'Super Heavyweight': 'Pesi supermassimi',
  },

  story: {
    decision: (method: Decision) => DECISIONS[method],
    ending,
    endingAlone: (method: WinMethod, round: number) => capital(ending(method, round)),
    result: (winner: string, method: WinMethod, round: number) =>
      `${winner}, ${ending(method, round)}`,
    draw: 'Pareggio',
    noContest: 'No contest',
    aiAhead: (name: string, score: number, otherScore: number) => `${name} ${score}–${otherScore}`,
    aiEven: (a: number, b: number) => `Pari, ${a}–${b}`,
    versus: (a: string, b: string) => `${a} vs. ${b}`,

    headline: {
      noContest: (a: string, b: string) => `${a} vs. ${b} finisce senza un vincitore`,
      draw: (a: string, b: string) => `${a} vs. ${b} finisce in pareggio`,
      dq: (winner: string, loser: string) => `${winner} batte ${loser} per squalifica`,
      koTko: (winner: string, loser: string, round: number) =>
        `${winner} ferma ${loser} al round ${round}`,
      submission: (winner: string, loser: string, round: number) =>
        `${winner} sottomette ${loser} al round ${round}`,
      oneRound: (a: string, b: string) => `${a} vs. ${b} si decide in un solo round`,
      split: (a: string, b: string) => `${a} vs. ${b} divide i giudici`,
      majority: (winner: string, loser: string) =>
        `${winner} supera ${loser} di misura, su due cartellini su tre`,
      unanimous: (winner: string, loser: string) =>
        `${winner} batte ${loser} su tutti e tre i cartellini`,
    },

    dek: {
      noContest: (round: number) =>
        `L'incontro è stato fermato al round ${round} e ufficialmente non conta per nessuna delle due parti.`,
      finish: (o: { detail: string | null; time: string; round: number; card: CardAtFinish }) => {
        const when = `${o.detail ? `${o.detail}, ` : ''}${o.time} del round ${o.round}.`;
        if (o.card.kind === 'none') return when;
        if (o.card.kind === 'even')
          return `${when} Fino a quel momento il nostro giudice IA vedeva parità.`;
        return `${when} Il nostro giudice IA vedeva avanti ${o.card.name}${o.card.untilThen ? ' fino a quel momento,' : ''} dopo ${o.card.rounds} round.`;
      },
      noScores:
        'Per questo incontro non risultano punteggi round per round, quindi mostriamo il risultato e le statistiche.',
      unconfirmed:
        'Non siamo riusciti a confermare i punteggi dei giudici round per round, quindi mostriamo solo il risultato.',
      oneRound: (round: number, title: boolean) =>
        `I giudici erano d'accordo su tutti i round tranne uno. Il round ${round} li ha divisi, ${title ? 'e ha deciso il titolo' : "e ha deciso l'incontro"}.`,
      agreed: "I tre giudici erano d'accordo su chi ha vinto ogni round.",
      disagreed: judgesDisagreed,
    },

    noAi: {
      endedEarly: 'Finito prima di un round completo',
      notScored: 'Senza punteggio del nostro giudice IA',
    },

    roundTitle: {
      finish: (round: number) => `Round ${round}: il finale`,
      won: (round: number, name: string) => `Round ${round}: ${name}`,
      split: (round: number) => `Round ${round}: giudici divisi`,
      plain: (round: number) => `Round ${round}`,
      onOurCard: (round: number, name: string) => `Round ${round}: ${name} sul nostro cartellino`,
      even: (round: number) => `Round ${round}: pari`,
    },

    round: {
      noStrikes: "Nessun colpo significativo a segno, né da una parte né dall'altra.",
      sameStrikes: (landed: number) =>
        `${count(landed, 'colpo significativo', 'colpi significativi')} a segno a testa.`,
      moreStrikes: (name: string, landed: number, otherLanded: number) =>
        `${name} ha messo a segno ${count(landed, 'colpo significativo', 'colpi significativi')} contro ${otherLanded}.`,
      actions: (name: string, did: RoundActions) => {
        const parts = [
          did.knockdowns > 0 && `ha messo a segno ${did.knockdowns} knockdown`,
          did.takedowns &&
            `ha completato ${did.takedowns.landed} takedown su ${did.takedowns.attempted}`,
          did.control && `ha tenuto il controllo per ${did.control}`,
          did.submissions > 0 &&
            `ha tentato ${count(did.submissions, 'sottomissione', 'sottomissioni')}`,
        ].filter((part) => typeof part === 'string');
        return `${name} ${list(parts)}.`;
      },
      deduction: (taken: number, name: string) => `L'arbitro ha tolto ${points(taken)} a ${name}.`,
      allJudges: (judges: number, name: string) =>
        `${judges === 3 ? 'Tutti e tre i' : `Tutti i ${judges}`} giudici l'hanno dato a ${name}.`,
      votes: (sides: readonly { name: string; votes: number }[], even: number) =>
        `Giudici: ${[...sides.map((s) => `${s.votes} per ${s.name}`), ...(even > 0 ? [`${even} pari`] : [])].join(', ')}.`,
    },

    factors: {
      'head strikes': 'colpi alla testa',
      'body strikes': 'colpi al corpo',
      'leg strikes': 'colpi alle gambe',
      knockdowns: 'knockdown',
      takedowns: 'takedown',
      'control time': 'tempo di controllo',
      'submissions and reversals': 'sottomissioni e ribaltamenti',
      'non-significant strikes': 'colpi non significativi',
    },

    lessons: {
      'head strikes':
        'I colpi puliti alla testa sono la cosa più facile da vedere per un giudice. Conta quelli, prima del totale dei pugni.',
      'body strikes':
        'I colpi al corpo fanno meno rumore tra il pubblico, ma valgono anche loro come striking efficace.',
      'leg strikes':
        "I calci alle gambe pesano di più quando cambiano il modo di muoversi dell'avversario. Osserva la guardia, non solo il calcio.",
      knockdowns:
        "Un knockdown è il segno più chiaro di danno in un round. I giudici pesano il danno prima dell'attività.",
      takedowns:
        'Un takedown vale per quello che ne viene fuori. Quando va a segno, chiediti cosa ha fatto con la posizione chi è finito sopra.',
      'control time':
        'Tenere qualcuno a terra conta soprattutto se porta a colpi o a tentativi di sottomissione. I giudici guardano prima quello.',
      'submissions and reversals':
        "Un tentativo di sottomissione conta quando mette l'avversario in pericolo vero, anche se poi ne esce.",
      'non-significant strikes':
        'I colpi leggeri in clinch e a terra si sommano, quando nel round non succede niente di più grosso.',
    },

    cards: {
      noAi: 'Il nostro giudice IA non ha dato punteggi a questo incontro. Gli servono statistiche complete e round da cinque minuti con le regole di oggi.',
      unconfirmed:
        "Non siamo riusciti a confermare i punteggi ufficiali round per round, quindi qui c'è solo il nostro cartellino.",
      notPublic:
        "Per questo incontro non esiste un cartellino ufficiale pubblico, quindi qui c'è solo il nostro.",
      disagreed: judgesDisagreed,
      agreed: "I giudici erano d'accordo su chi ha vinto ogni round.",
      deduction: (o: { points: number; name: string; round: number; included: boolean }) =>
        `L'arbitro ha tolto ${o.points === 1 ? 'un punto' : `${o.points} punti`} a ${o.name} al round ${o.round}${o.included ? ', e tutti i cartellini qui ne tengono conto' : ''}.`,
    },
  },

  eloReason: {
    draw: {
      favorite: (me: string) =>
        `Il nostro Elo si aspettava una vittoria di ${me}, quindi un pareggio costa qualcosa.`,
      underdog: (me: string) =>
        `Il nostro Elo si aspettava una sconfitta di ${me}, quindi un pareggio aiuta un po'.`,
      even: 'Per il nostro Elo era un incontro alla pari, quindi un pareggio cambia poco.',
    },
    clearFavorite: {
      won: (me: string) =>
        `Il nostro Elo si aspettava una vittoria di ${me}, quindi la vittoria è valsa meno.`,
      lost: (me: string) =>
        `Il nostro Elo si aspettava una vittoria di ${me}, quindi la sconfitta è costata di più.`,
    },
    favorite: {
      won: (me: string) =>
        `Per il nostro Elo ${me} aveva il pronostico a favore, quindi la vittoria è valsa un po' meno.`,
      lost: (me: string) =>
        `Per il nostro Elo ${me} aveva il pronostico a favore, quindi la sconfitta è costata un po' di più.`,
    },
    even: 'Per il nostro Elo era un incontro alla pari.',
    underdog: {
      won: (me: string) =>
        `Per il nostro Elo ${me} aveva il pronostico contro, quindi la vittoria è valsa di più.`,
      lost: (me: string) =>
        `Per il nostro Elo ${me} aveva il pronostico contro, quindi la sconfitta è costata un po' meno.`,
    },
    clearUnderdog: {
      won: (me: string) =>
        `Il nostro Elo si aspettava una sconfitta di ${me}, quindi la vittoria è valsa molto di più.`,
      lost: (me: string) =>
        `Il nostro Elo si aspettava una sconfitta di ${me}, quindi la sconfitta è costata meno.`,
    },

    counted: {
      draw: 'Un pareggio conta pochissimo.',
      finish: 'Una finalizzazione conta più di una decisione tirata.',
      comeback: (winner: string) =>
        `Senza la sequenza finale, ${winner} era sotto nelle statistiche: conta come una rimonta, che vale meno.`,
      clearFinish: (winner: string) =>
        `${winner} era avanti nelle statistiche e ha chiuso prima del limite: il tipo di vittoria che conta di più.`,
      closeFinish: (winner: string) =>
        `${winner} ha chiuso prima del limite un incontro equilibrato nelle statistiche, quindi conta meno di uno a senso unico.`,
      oneSidedDecision:
        'È stata una decisione a senso unico, che conta quasi quanto una finalizzazione.',
      decision: 'Una decisione conta meno di una finalizzazione a senso unico.',
      splitDecision: 'I giudici si sono divisi, e una decisione non unanime conta poco.',
      closeDecision: 'I cartellini erano tirati, e una decisione tirata conta meno.',
    },

    passed: (o: { decision: boolean; me: string; them: string; won: boolean }) =>
      `${o.decision ? 'I giudici sono stati unanimi, quindi' : 'La vittoria è stata netta, quindi'} ${o.me} ${o.won ? 'passa anche davanti a' : 'finisce anche dietro a'} ${o.them}.`,
    newToRanking: (me: string) =>
      `${me} era da poco nel nostro ranking, e i primi incontri muovono di più il numero.`,
    otherResults:
      "Il numero reagisce anche agli altri risultati di quella sera, e stavolta hanno pesato più dell'incontro stesso.",
  },

  headlines: {
    passed: (winner: string, loser: string) => `${winner} ha appena superato ${loser}`,
    gained: (name: string, gain: number) => `${name} ha guadagnato ${points(gain)}`,
    atBest: 'Al massimo in carriera',
    belowBest: (below: number) => `${points(below)} sotto il massimo in carriera`,
    disagreement: (o: { votes: number; cards: number; winner: string; ours: string }) => {
      const judges =
        o.votes === 0
          ? 'I giudici hanno'
          : o.votes === o.cards && o.cards === 3
            ? 'Tutti e tre i giudici hanno'
            : o.votes === 1
              ? 'Un giudice ha'
              : `${(o.votes <= 6 && COUNT[o.votes]) || o.votes} giudici hanno`;
      return `${judges} scelto ${o.winner}. Il nostro giudice IA ha scelto ${o.ours}.`;
    },
    differentRounds: (rounds: readonly number[]) =>
      `Ha visto i round ${list(rounds.map(String))} in modo diverso dalla maggior parte dei giudici.`,
    differentRound: (o: {
      round: number;
      story: string;
      name: string;
      sure: number;
      barely: boolean;
    }) =>
      `Il round ${o.round} ha fatto la differenza. ${o.story} Il nostro giudice IA l'ha dato a ${o.name} ed era sicuro ${o.barely ? 'solo ' : ''}${al(`${o.sure}%`)}.`,
    career: {
      atPeak: (active: boolean) =>
        active
          ? 'Nel punto più alto della carriera'
          : 'Uscita di scena nel punto più alto della carriera',
      belowPeak: (below: number, day: string) => `${points(below)} sotto il picco ${del(day)}`,
      peak: (peak: number, day: string) => `Il picco: ${peak}, ${il(day)}`,
    },
  },

  era: {
    reign: (o: { years: number; from: number; to: number }) =>
      o.years === 1 ? `1 anno, ${o.from}` : `${o.years} anni di fila, dal ${o.from} al ${o.to}`,
    title: {
      none: 'Ancora nessun incontro per il titolo nella categoria.',
      otherOnce: (name: string) => `L'aveva vinto ${name}.`,
      others: (o: {
        differed: number;
        years: number;
        who: readonly { name: string; years: readonly number[] }[];
      }) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when = o.differed === o.years ? 'ogni anno' : `in ${o.differed} anni su ${o.years}`;
        return `L'aveva vinto qualcun altro ${when}: ${who}.`;
      },
      sameFrom: (year: number) =>
        `Dal ${year} l'aveva vinto chi era il nostro n. 1. Prima, nessun incontro per il titolo.`,
      same: (years: number) =>
        years === 1
          ? "L'aveva vinto chi era il nostro n. 1."
          : "L'aveva vinto chi era il nostro n. 1, ogni anno.",
    },
    summary: (o: { eras: number; latest: { name: string; lead: number | null } | null }) => {
      const held =
        o.eras === 0
          ? 'Finora nessuno ha tenuto il nostro n. 1 per tre anni di fila.'
          : o.eras === 1
            ? 'Un solo nome ha tenuto il nostro n. 1 per tre anni di fila o più.'
            : `${COUNT[o.eras] ?? o.eras} nomi hanno tenuto il nostro n. 1 per tre anni di fila o più.`;
      if (!o.latest) return held;
      const ahead =
        o.latest.lead === null ? '' : `, con ${points(o.latest.lead)} di vantaggio sul nostro n. 2`;
      return `${held} L'ultimo anno si è chiuso con ${o.latest.name} al n. 1${ahead}.`;
    },
  },

  career: {
    recordWithNoContests: (record: string, noContests: number) =>
      `${record} (${noContests} no contest)`,
    views: {
      all: 'Tutti',
      title: 'Per il titolo',
      finishes: 'Finalizzazioni',
      losses: 'Sconfitte',
    },
    eloNote: {
      retired: (day: string) => `Elo finale prima del ritiro, dopo l'incontro ${del(day)}`,
      inactive: (day: string) =>
        `Il nostro Elo dopo l'ultimo incontro che ha contato, quello ${del(day)}`,
      active: (o: { through: string; afterLast: number | null; unranked: boolean }) =>
        [
          `Il nostro Elo, incontri fino ${al(o.through)}.`,
          o.afterLast !== null && `Subito dopo l'ultimo incontro era ${o.afterLast}.`,
          o.unranked && 'Ancora fuori dal ranking: servono tre incontri in UFC.',
        ]
          .filter(Boolean)
          .join(' '),
    },
  },

  matchup: {
    caveats: {
      menAndWomen:
        'In UFC uomini e donne non si affrontano mai, quindi il nostro Elo non può metterli a confronto.',
      unrated:
        "Al nostro Elo serve almeno un incontro valido per parte, quindi qui non c'è una probabilità da mostrare.",
      weights: 'Combattono in categorie diverse, e il nostro Elo non sa nulla della stazza.',
      inactive: (name: string) =>
        `${name} non è in attività in UFC, quindi qui vale l'Elo dopo l'ultimo incontro che ha contato.`,
      newcomer: (name: string) =>
        `${name} è da poco nel nostro ranking, quindi il numero può ancora muoversi molto.`,
    },
    headline: {
      sideBySide: (a: string, b: string) => `${a} e ${b}, fianco a fianco`,
      tooClose: 'Troppo equilibrio per il nostro Elo',
      clearFavorite: (name: string) => `Il nostro Elo vede nettamente avanti ${name}`,
      edge: (name: string) => `Il nostro Elo vede leggermente avanti ${name}`,
    },
    sameElo: 'Hanno lo stesso Elo, quindi le probabilità sono pari.',
    chance: (o: { ahead: string; apart: number; share: number; coinFlip: boolean }) =>
      [
        `${o.ahead} ha ${o.apart} ${o.apart === 1 ? 'punto' : 'punti'} Elo in più.`,
        `Su 100 incontri tra fighter con questo distacco, il nostro Elo si aspetta che chi è avanti ne vinca circa ${o.share}.`,
        ...(o.coinFlip ? ['È quasi un testa o croce.'] : []),
      ].join(' '),
  },

  rating: {
    official: {
      notRanked: 'Non presente',
      notRankedLabel: 'nella top 15 ufficiale della UFC',
      champion: 'Titolo',
      place: (rank: number) => `N. ${rank}`,
      label: (o: {
        division: string | null;
        others: readonly { rank: number; division: string }[];
      }) =>
        [
          `${o.division ? `${inDivision(o.division)}, ` : ''}nel ranking ufficiale della UFC`,
          ...o.others.map((other) => `${place(other.rank)} ${inDivision(other.division)}`),
        ].join(', '),
    },
    officialPlace: (o: { rank: number; division: string | null }) =>
      `${capital(place(o.rank))}${o.division ? ` ${inDivision(o.division)}` : ''}`,
    officialLine: (o: { rank: number; division: string | null }) =>
      `${o.rank === 0 ? 'Titolo UFC' : `N. ${o.rank} UFC`}${o.division ? ` ${inDivision(o.division)}` : ''}`,
  },

  gym: {
    moved: (name: string, move: 'joined' | 'left') =>
      `${name} (${move === 'joined' ? 'arrivo' : 'uscita'} quell'anno)`,
    years: {
      span: (from: number, to: number) => `Dal ${from} al ${to}`,
      since: (year: number) => `Dal ${year}`,
      joined: (year: number) => `Arrivo nel ${year}`,
      until: (year: number) => `Fino al ${year}`,
      seen: (year: number) => `Presente nel ${year}`,
    },
  },

  gap: {
    topics: {
      volume: 'Volume',
      defense: 'Difesa',
      accuracy: 'Precisione',
      takedowns: 'Takedown',
      control: 'Controllo',
      age: 'Età',
      reach: 'Allungo',
    },
    rate: (value: number) => value.toFixed(1).replace('.', ','),
    share: (value: number) => `${Math.round(100 * value)}%`,
    versus: (a: string, b: string) => `${a} vs. ${b}`,
    years: (years: number) => `${years} anni`,
    inches: (inches: number) => `${inches} pollici`,
    volume: (one: string, n: string, two: string, m: string) =>
      `${one} mette a segno ${n} colpi significativi al minuto, ${two} ${m}.`,
    defense: (one: string, n: string, two: string, m: string) =>
      `${one} subisce ${n} colpi significativi al minuto, ${two} ${m}.`,
    accuracy: (one: string, n: string, two: string, m: string) =>
      `${one} mette a segno ${il(n)} dei colpi significativi tentati, ${two} ${il(m)}.`,
    takedowns: (one: string, n: string, two: string, m: string) =>
      `${one} completa ${n} takedown ogni 15 minuti, ${two} ${m}.`,
    control: (one: string, n: string, two: string, m: string) =>
      `${one} passa ${il(n)} di un incontro in controllo, ${two} ${il(m)}.`,
    born: (a: string, yearA: string, b: string, yearB: string) =>
      `${a} è del ${yearA}, ${b} del ${yearB}.`,
    reach: (longer: string, inches: number, shorter: string, otherInches: number) =>
      `${longer} ha un allungo di ${inches}″, ${shorter} di ${otherInches}″.`,
  },
};
