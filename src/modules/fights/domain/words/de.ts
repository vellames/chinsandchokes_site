import { plural } from '@/core/format';
import type { TeamThen } from '../gym';
import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in German (Germany). Same shape and same rules as `en.ts`: read its header.
 *
 * The gender of a name is unknown, so a sentence never needs it: "unser Elo sah X vorn", never "X war der
 * Favorit / die Favoritin". "Kämpfer" is the generic word. A division arrives as a neuter noun
 * ("Leichtgewicht", "Frauen-Strohgewicht", "Catchweight") and goes after "im". The reader is "du".
 * A percentage has a non-breaking space before the sign, a decimal has a comma, "No. 1" is "Nr. 1".
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

const count = (n: number, one: string, many: string) =>
  `${n} ${plural('de', n, { one, other: many })}`;
const points = (n: number) => count(n, 'Punkt', 'Punkte');
const rounds = (n: number) => count(n, 'Runde', 'Runden');
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "1", "1 und 2", "1, 2 und 3". */
const list = (items: readonly string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} und ${items.at(-1)}`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'einstimmige Entscheidung',
  decision_split: 'geteilte Entscheidung',
  decision_majority: 'Mehrheitsentscheidung',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'Submission',
  dq: 'Disqualifikation',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]} in Runde ${round}`
    : DECISIONS[method];

const judgesDisagreed = (numbers: readonly number[]) =>
  `Die Punktrichter waren sich bei ${numbers.length === 1 ? 'Runde' : 'den Runden'} ${list(numbers.map(String))} uneinig.`;

/** The UFC's own belt is "Champion"; it is never the last winner of a title fight. */
const place = (rank: number) => (rank === 0 ? 'Champion' : `Nr.\u00a0${rank}`);

const COUNT: Readonly<Record<number, string>> = {
  1: 'Ein',
  2: 'Zwei',
  3: 'Drei',
  4: 'Vier',
  5: 'Fünf',
  6: 'Sechs',
};

const MOVES: Readonly<Record<NonNullable<TeamThen['move']>, string>> = {
  joined: 'in dem Jahr dazugekommen',
  left: 'in dem Jahr gegangen',
};

export const de: Words = {
  text: {
    /** Items of one sentence in a row: "1 und 3", "Ana, Bia und Cris". */
    list,
    /** Finished sentences, one after the other. */
    sentences: (parts: readonly string[]) => parts.join(' '),
  },

  /** How a fighter stands, by the name the data gives it. */
  stance: {
    Orthodox: 'Normalauslage',
    Southpaw: 'Rechtsauslage',
    Switch: 'Wechselauslage',
    'Open Stance': 'Offene Auslage',
    Sideways: 'Seitliche Auslage',
  },

  /** Weight classes and ranking lists, by the name the data gives them. Every one reads well after "im". */
  division: {
    Flyweight: 'Fliegengewicht',
    Bantamweight: 'Bantamgewicht',
    Featherweight: 'Federgewicht',
    Lightweight: 'Leichtgewicht',
    Welterweight: 'Weltergewicht',
    Middleweight: 'Mittelgewicht',
    'Light Heavyweight': 'Halbschwergewicht',
    Heavyweight: 'Schwergewicht',
    "Women's Strawweight": 'Frauen-Strohgewicht',
    "Women's Flyweight": 'Frauen-Fliegengewicht',
    "Women's Bantamweight": 'Frauen-Bantamgewicht',
    "Women's Featherweight": 'Frauen-Federgewicht',
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": 'Pound for Pound der Männer',
    "Women's pound for pound": 'Pound for Pound der Frauen',
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: 'Catchweight',
    'Catch Weight': 'Catchweight',
    /** The early UFC: no weight limit. */
    'Open Weight': 'Open Weight',
    'Super Heavyweight': 'Superschwergewicht',
  },

  story: {
    /** Inside a sentence or after a name: "geteilte Entscheidung". */
    decision: (method: Decision) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence: "KO/TKO in Runde 5". */
    ending,
    /** The same as the first words of a line: "Geteilte Entscheidung", "KO/TKO in Runde 5". */
    endingAlone: (method: WinMethod, round: number) => capital(ending(method, round)),
    /** One line for a list of fights: "Strickland, geteilte Entscheidung", "Van, KO/TKO in Runde 5". */
    result: (winner: string, method: WinMethod, round: number) =>
      `${winner}, ${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: 'Unentschieden',
    noContest: 'No Contest',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name: string, score: number, otherScore: number) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead: "Ausgeglichen, 28–28". */
    aiEven: (a: number, b: number) => `Ausgeglichen, ${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a: string, b: string) => `${a} vs. ${b}`,

    /** The title of a fight's page. `a` and `b` in the order of the bout; `winner` and `loser` when it matters. */
    headline: {
      noContest: (a: string, b: string) => `${a} vs. ${b} endete ohne Sieger`,
      draw: (a: string, b: string) => `${a} vs. ${b} endete unentschieden`,
      dq: (winner: string, loser: string) => `${winner} besiegte ${loser} durch Disqualifikation`,
      koTko: (winner: string, loser: string, round: number) =>
        `${winner} stoppte ${loser} in Runde ${round}`,
      submission: (winner: string, loser: string, round: number) =>
        `${winner} zwang ${loser} in Runde ${round} zur Aufgabe`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a: string, b: string) => `${a} vs. ${b}: Eine einzige Runde gab den Ausschlag`,
      split: (a: string, b: string) => `${a} vs. ${b} spaltete die Punktrichter`,
      majority: (winner: string, loser: string) =>
        `${winner} lag auf zwei von drei Punktzetteln vor ${loser}`,
      unanimous: (winner: string, loser: string) =>
        `${winner} besiegte ${loser} auf allen drei Punktzetteln`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round: number) =>
        `Der Kampf wurde in Runde ${round} abgebrochen und zählt offiziell für keinen der beiden.`,
      /**
       * A fight that was stopped. `detail` is how, as the data says it ("Punches", "Rear Naked Choke"; not
       * translated) or null; `time` is the clock of the last round, "4:32".
       */
      finish: (o: { detail: string | null; time: string; round: number; card: CardAtFinish }) => {
        const when = `${o.detail ? `${o.detail}, ` : ''}${o.time} in Runde ${o.round}.`;
        if (o.card.kind === 'none') return when;
        if (o.card.kind === 'even')
          return `${when} Unser KI-Punktrichter sah den Kampf bis dahin ausgeglichen.`;
        return `${when} Unser KI-Punktrichter hatte ${o.card.name} ${o.card.untilThen ? 'bis dahin ' : ''}nach ${rounds(o.card.rounds)} vorn.`;
      },
      noScores:
        'Zu diesem Kampf sind keine Rundenwertungen erfasst, deshalb zeigen wir das Ergebnis und die Statistiken.',
      unconfirmed:
        'Wir konnten die Rundenwertungen der Punktrichter nicht bestätigen, deshalb zeigen wir nur das Ergebnis.',
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round: number, title: boolean) =>
        `Die Punktrichter waren sich in jeder Runde einig, bis auf eine. Runde ${round} spaltete sie, ${title ? 'und sie entschied den Titelkampf' : 'und sie entschied den Kampf'}.`,
      agreed: 'Die drei Punktrichter waren sich einig, wer welche Runde gewonnen hat.',
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: 'Vor einer vollen Runde beendet',
      notScored: 'Von unserem KI-Punktrichter nicht gewertet',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round: number) => `Runde ${round}: das Finish`,
      /** Every judge gave it to `name`. */
      won: (round: number, name: string) => `Runde ${round}: ${name}`,
      split: (round: number) => `Runde ${round}: Die Punktrichter waren uneinig`,
      /** Nobody scored it. */
      plain: (round: number) => `Runde ${round}`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round: number, name: string) => `Runde ${round}: ${name} auf unserem Zettel`,
      even: (round: number) => `Runde ${round}: ausgeglichen`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: 'Keiner der beiden landete einen signifikanten Treffer.',
      sameStrikes: (landed: number) =>
        `Beide landeten ${count(landed, 'signifikanten Treffer', 'signifikante Treffer')}.`,
      /** `name` landed more. */
      moreStrikes: (name: string, landed: number, otherLanded: number) =>
        `${name} landete ${count(landed, 'signifikanten Treffer', 'signifikante Treffer')}, auf der anderen Seite waren es ${otherLanded}.`,
      /** At least one of the four is there. */
      actions: (name: string, did: RoundActions) => {
        const parts = [
          did.knockdowns > 0 && `erzielte ${count(did.knockdowns, 'Knockdown', 'Knockdowns')}`,
          did.takedowns &&
            `brachte ${did.takedowns.landed} von ${count(did.takedowns.attempted, 'Takedown', 'Takedowns')} durch`,
          did.control && `hielt ${did.control} Minuten lang die Kontrolle`,
          did.submissions > 0 && `versuchte ${count(did.submissions, 'Submission', 'Submissions')}`,
        ].filter((part) => typeof part === 'string');
        return `${name} ${list(parts)}.`;
      },
      deduction: (taken: number, name: string) =>
        `Der Ringrichter zog ${name} ${count(taken, 'Punkt', 'Punkte')} ab.`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges: number, name: string) =>
        `${judges === 3 ? 'Alle drei' : `Alle ${judges}`} Punktrichter gaben die Runde an ${name}.`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides: readonly { name: string; votes: number }[], even: number) =>
        `Punktrichter: ${[...sides.map((s) => `${s.votes} für ${s.name}`), ...(even > 0 ? [`${even} ausgeglichen`] : [])].join(', ')}.`,
    },

    /** What moved our AI judge in a round, as the model names it. They go in a list. */
    factors: {
      'head strikes': 'Kopftreffer',
      'body strikes': 'Körpertreffer',
      'leg strikes': 'Beintreffer',
      knockdowns: 'Knockdowns',
      takedowns: 'Takedowns',
      'control time': 'Kontrollzeit',
      'submissions and reversals': 'Submissions und Reversals',
      'non-significant strikes': 'nicht signifikante Treffer',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        'Saubere Treffer zum Kopf sieht ein Punktrichter am leichtesten. Zähl die, bevor du alle Schläge zählst.',
      'body strikes':
        'Körpertreffer bringen weniger Lärm vom Publikum, zählen aber genauso als effektives Striking.',
      'leg strikes':
        'Leg Kicks zählen am meisten, wenn sie verändern, wie sich der andere bewegt. Achte auf den Stand, nicht nur auf den Kick.',
      knockdowns:
        'Ein Knockdown ist das klarste Zeichen für Schaden in einer Runde. Punktrichter gewichten Schaden vor Aktivität.',
      takedowns:
        'Ein Takedown zählt für das, was aus ihm folgt. Frag dich danach, was der Kämpfer oben aus der Position gemacht hat.',
      'control time':
        'Jemanden unten zu halten zählt am meisten, wenn daraus Treffer oder Submission-Gefahr entstehen. Darauf schauen Punktrichter zuerst.',
      'submissions and reversals':
        'Ein Submission-Versuch zählt, wenn er den anderen wirklich in Gefahr bringt, auch wenn der sich befreit.',
      'non-significant strikes':
        'Kleine Treffer im Clinch und am Boden summieren sich, wenn in der Runde nichts Größeres passiert.',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: 'Unser KI-Punktrichter hat diesen Kampf nicht gewertet. Er braucht vollständige Statistiken und Fünf-Minuten-Runden nach den heutigen Regeln.',
      /** A decision with no official round scores. */
      unconfirmed:
        'Wir konnten die offiziellen Rundenwertungen nicht bestätigen, deshalb steht hier nur unser Zettel.',
      /** A stopped fight: the official cards were never published. */
      notPublic:
        'Zu diesem Kampf gibt es keinen öffentlichen offiziellen Punktzettel, deshalb steht hier nur unserer.',
      disagreed: judgesDisagreed,
      agreed: 'Die Punktrichter waren sich einig, wer welche Runde gewonnen hat.',
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o: { points: number; name: string; round: number; included: boolean }) =>
        `Der Ringrichter zog ${o.name} in Runde ${o.round} ${o.points === 1 ? 'einen Punkt' : `${o.points} Punkte`} ab${o.included ? ', und jeder Punktzettel hier berücksichtigt das' : ''}.`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was: our Elo had `me` as the favorite, as the underdog, or neither. */
    draw: {
      favorite: (me: string) =>
        `Unser Elo rechnete mit einem Sieg für ${me}, deshalb kostet ein Unentschieden ein wenig.`,
      underdog: (me: string) =>
        `Unser Elo rechnete mit einer Niederlage für ${me}, deshalb hilft ein Unentschieden ein wenig.`,
      even: 'Unser Elo sah einen ausgeglichenen Kampf, deshalb ändert ein Unentschieden wenig.',
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me: string) =>
        `Unser Elo rechnete mit einem Sieg für ${me}, deshalb war der Sieg weniger wert.`,
      lost: (me: string) =>
        `Unser Elo rechnete mit einem Sieg für ${me}, deshalb kostete die Niederlage mehr.`,
    },
    favorite: {
      won: (me: string) => `Unser Elo sah ${me} vorn, deshalb war der Sieg etwas weniger wert.`,
      lost: (me: string) => `Unser Elo sah ${me} vorn, deshalb kostete die Niederlage etwas mehr.`,
    },
    even: 'Unser Elo sah einen ausgeglichenen Kampf.',
    underdog: {
      won: (me: string) => `Unser Elo sah ${me} im Nachteil, deshalb war der Sieg mehr wert.`,
      lost: (me: string) =>
        `Unser Elo sah ${me} im Nachteil, deshalb kostete die Niederlage etwas weniger.`,
    },
    clearUnderdog: {
      won: (me: string) =>
        `Unser Elo rechnete mit einer Niederlage für ${me}, deshalb war der Sieg viel mehr wert.`,
      lost: (me: string) =>
        `Unser Elo rechnete mit einer Niederlage für ${me}, deshalb kostete die Niederlage weniger.`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: 'Ein Unentschieden zählt kaum.',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: 'Ein Finish zählt mehr als eine enge Punktentscheidung.',
      comeback: (winner: string) =>
        `Ohne die entscheidende Sequenz lag ${winner} nach den Statistiken zurück, deshalb zählte das als Comeback, und das ist weniger wert.`,
      clearFinish: (winner: string) =>
        `${winner} lag nach den Statistiken vorn und holte das Finish: die Art von Sieg, die am meisten zählt.`,
      closeFinish: (winner: string) =>
        `${winner} holte das Finish in einem Kampf, der nach den Statistiken eng war, deshalb zählte es weniger als ein einseitiges.`,
      oneSidedDecision:
        'Es war eine einseitige Punktentscheidung, und die zählt fast so viel wie ein Finish.',
      decision: 'Eine Punktentscheidung zählt weniger als ein einseitiges Finish.',
      splitDecision: 'Die Punktrichter waren uneinig, und eine geteilte Entscheidung zählt wenig.',
      closeDecision: 'Die Punktzettel waren eng, und eine enge Punktentscheidung zählt weniger.',
    },

    /**
     * A clear win also put the winner ahead of the loser in our ranking. `decision`: it was a unanimous
     * decision, otherwise a finish. `won`: `me` is the one who moved ahead.
     */
    passed: (o: { decision: boolean; me: string; them: string; won: boolean }) =>
      `${o.decision ? 'Die Punktrichter waren sich einig' : 'Der Sieg war klar'}, deshalb ${o.won ? `zog ${o.me} auch an ${o.them} vorbei` : `fiel ${o.me} auch hinter ${o.them} zurück`}.`,
    newToRanking: (me: string) =>
      `${me} war neu in unserer Rangliste, und frühe Kämpfe bewegen die Zahl stärker.`,
    /** The number moved against the result of the fight. */
    otherResults:
      'Die Zahl reagiert auch auf andere Ergebnisse des Abends, und diesmal wogen sie schwerer als der Kampf selbst.',
  },

  /** Headlines the home page and a fighter's page write from the data. No full stop unless it has two sentences. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner: string, loser: string) => `${winner} ist gerade an ${loser} vorbeigezogen`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name: string, gain: number) => `${name} hat ${points(gain)} gewonnen`,
    /** Next to a leader's Elo of today. */
    atBest: 'Auf dem Bestwert der Karriere',
    belowBest: (below: number) => `${points(below)} unter dem Bestwert der Karriere`,
    /**
     * Our AI judge saw another winner. `votes` of the `cards` official cards had `winner` (0 when the cards
     * we have don't say); `ours` is who our AI judge had.
     */
    disagreement: (o: { votes: number; cards: number; winner: string; ours: string }) => {
      const judges =
        o.votes === 0
          ? 'Die Punktrichter hatten'
          : o.votes === o.cards && o.cards === 3
            ? 'Alle drei Punktrichter hatten'
            : `${(o.votes <= 3 && COUNT[o.votes]) || o.votes} Punktrichter ${o.votes === 1 ? 'hatte' : 'hatten'}`;
      return `${judges} ${o.winner} vorn. Unser KI-Punktrichter hatte ${o.ours} vorn.`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (numbers: readonly number[]) =>
      `Er sah die Runden ${list(numbers.map(String))} anders als die meisten Punktrichter.`,
    /**
     * One round where our AI judge and most judges differed. `story` is the text about that round (from
     * `story.round`), `sure` is 50 to 100 and `barely` says it was close to a coin flip.
     */
    differentRound: (o: {
      round: number;
      story: string;
      name: string;
      sure: number;
      barely: boolean;
    }) =>
      `Runde ${o.round} machte den Unterschied. ${o.story} Unser KI-Punktrichter gab sie an ${o.name} und war sich ${o.barely ? 'nur ' : ''}zu ${o.sure}\u00a0% sicher.`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. `day` is "24. Okt. 2026". */
    career: {
      atPeak: (active: boolean): string =>
        active ? 'Auf dem Höchststand der Karriere' : 'Abschied auf dem Höchststand der Karriere',
      belowPeak: (below: number, day: string) => `${points(below)} unter dem Höchstwert vom ${day}`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak: number, day: string) => `Der Höchstwert: ${peak}, am ${day}`,
    },
  },

  /** Who was our No. 1 of a division, year by year. "It" in the title notes is the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "3 Jahre in Folge, 2018 bis 2020", "1 Jahr, 2021". */
    reign: (o: { years: number; from: number; to: number }) =>
      o.years === 1 ? `1 Jahr, ${o.from}` : `${o.years} Jahre in Folge, ${o.from} bis ${o.to}`,
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "the champion". */
    title: {
      none: 'Noch kein Titelkampf in der Gewichtsklasse.',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name: string) => `${name} hatte ihn gewonnen.`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o: {
        differed: number;
        years: number;
        who: readonly { name: string; years: readonly number[] }[];
      }) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when =
          o.differed === o.years ? 'in jedem Jahr' : `in ${o.differed} von ${o.years} Jahren`;
        return `Jemand anderes hatte ihn ${when} gewonnen: ${who}.`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year: number) =>
        `Ab ${year} hatte derselbe Name ihn gewonnen. Davor gab es keinen Titelkampf.`,
      /** `years` of the spell, one or more. */
      same: (years: number): string =>
        years === 1
          ? 'Derselbe Name hatte ihn gewonnen.'
          : 'Derselbe Name hatte ihn gewonnen, in jedem Jahr.',
    },
    /**
     * The opening line of a division's page: how many fighters had an era (three years in a row or more as
     * our No. 1), then the No. 1 of the latest year and the Elo points over our No. 2 (null with no No. 2).
     */
    summary: (o: { eras: number; latest: { name: string; lead: number | null } | null }) => {
      const held =
        o.eras === 0
          ? 'Noch niemand war drei Jahre in Folge unsere Nr.\u00a01.'
          : `${o.eras === 1 ? 'Ein Kämpfer war' : `${COUNT[o.eras] ?? o.eras} Kämpfer waren`} drei Jahre in Folge oder länger unsere Nr.\u00a01.`;
      if (!o.latest) return held;
      const ahead =
        o.latest.lead === null ? '' : `, ${points(o.latest.lead)} vor unserer Nr.\u00a02`;
      return `${held} Die jüngste Nr.\u00a01 ist ${o.latest.name}${ahead}.`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3 (1 No Contest)". `record` is "12–3" or "36–19–1". */
    recordWithNoContests: (record: string, noContests: number) =>
      `${record} (${count(noContests, 'No Contest', 'No Contests')})`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: 'Alle',
      title: 'Titelkämpfe',
      finishes: 'Finishes',
      losses: 'Niederlagen',
    },
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day: string) => `Letztes Elo vor dem Karriereende, nach dem Kampf am ${day}`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day: string) => `Unser Elo nach dem letzten Kampf, der zählte, am ${day}`,
      /**
       * An active fighter. `afterLast`: the Elo right after the last fight, when today's is another (results
       * of past opponents keep moving it), else null. `unranked`: under three UFC fights.
       */
      active: (o: { through: string; afterLast: number | null; unranked: boolean }) =>
        [
          `Unser Elo, Kämpfe bis ${o.through}.`,
          o.afterLast !== null && `Direkt nach dem letzten Kampf lag es bei ${o.afterLast}.`,
          o.unranked && 'Noch nicht in der Rangliste: Dafür braucht es drei UFC-Kämpfe.',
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
        'Männer und Frauen treffen in der UFC nie aufeinander, deshalb kann unser Elo sie nicht vergleichen.',
      unrated:
        'Unser Elo braucht von beiden einen gewerteten Kampf, deshalb können wir hier keine Chance zeigen.',
      weights:
        'Sie kämpfen in verschiedenen Gewichtsklassen, und unser Elo weiß nichts über Körpergröße und Gewicht.',
      inactive: (name: string) =>
        `${name} ist in der UFC nicht aktiv, deshalb gilt hier das Elo nach dem letzten Kampf, der zählte.`,
      newcomer: (name: string) =>
        `${name} ist neu in unserer Rangliste, die Zahl kann sich also noch stark bewegen.`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a: string, b: string) => `${a} und ${b} im direkten Vergleich`,
      tooClose: 'Unser Elo kann die beiden nicht trennen',
      clearFavorite: (name: string) => `Unser Elo sieht ${name} klar vorn`,
      edge: (name: string) => `Unser Elo sieht ${name} leicht vorn`,
    },
    sameElo: 'Beide haben dasselbe Elo, deshalb bekommt jeder die gleiche Chance.',
    /**
     * What the chance means. `ahead` has `apart` Elo points more; `share` is the chance of the one ahead,
     * 50 to 100; `coinFlip`: the two chances are almost the same.
     */
    chance: (o: { ahead: string; apart: number; share: number; coinFlip: boolean }) =>
      [
        `${o.ahead} liegt ${o.apart} ${plural('de', o.apart, { one: 'Elo-Punkt', other: 'Elo-Punkte' })} vorn.`,
        `Von 100 Kämpfen zwischen Kämpfern mit diesem Abstand erwartet unser Elo etwa ${o.share} Siege für die Seite mit der höheren Zahl.`,
        ...(o.coinFlip ? ['Das ist fast ein Münzwurf.'] : []),
      ].join(' '),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: 'Nicht gelistet',
      notRankedLabel: 'in den Top 15 der UFC',
      champion: 'Champion',
      /** A place from 1 to 15. */
      place: (rank: number) => `Nr.\u00a0${rank}`,
      /**
       * Where the value holds. `division` only when it isn't the fighter's division by our count; `others`
       * are the other divisions the UFC ranks the fighter in (rank 0 is the champion).
       */
      label: (o: {
        division: string | null;
        others: readonly { rank: number; division: string }[];
      }) =>
        [
          `${o.division ? `im ${o.division}, ` : ''}in der Rangliste der UFC`,
          ...o.others.map((other) => `${place(other.rank)} im ${other.division}`),
        ].join(', '),
    },
    /** The same place where the row already says "UFC": "Champion", "Nr. 2", "Nr. 1 im Halbschwergewicht". */
    officialPlace: (o: { rank: number; division: string | null }) =>
      `${place(o.rank)}${o.division ? ` im ${o.division}` : ''}`,
    /** In one line: "UFC-Champion", "Nr. 2 der UFC", "Nr. 1 der UFC im Halbschwergewicht". Rank 0 is the champion. */
    officialLine: (o: { rank: number; division: string | null }) =>
      `${o.rank === 0 ? 'UFC-Champion' : `Nr.\u00a0${o.rank} der UFC`}${o.division ? ` im ${o.division}` : ''}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name: string, move: NonNullable<TeamThen['move']>) => `${name} (${MOVES[move]})`,
    /** How long a stay lasted. */
    years: {
      span: (from: number, to: number) => `${from} bis ${to}`,
      /** Still there. */
      since: (year: number) => `Seit ${year}`,
      /** We know when it started, not if it goes on. */
      joined: (year: number) => `Dazugekommen ${year}`,
      until: (year: number) => `Bis ${year}`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year: number) => `Dort im Jahr ${year}`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: 'Volumen',
      defense: 'Defensive',
      accuracy: 'Trefferquote',
      takedowns: 'Takedowns',
      control: 'Kontrolle',
      age: 'Alter',
      reach: 'Reichweite',
    },
    /** An average with one decimal: "5,2". */
    rate: (value: number) => value.toFixed(1).replace('.', ','),
    /** 0 to 1 as a whole percentage: "45 %". */
    share: (value: number) => `${Math.round(100 * value)}\u00a0%`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a: string, b: string) => `${a} vs. ${b}`,
    /** The distance in age, always four or more. */
    years: (years: number) => `${years} Jahre`,
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches: number) => `${inches} Zoll`,
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. The
     * numbers come written with `rate` or `share`.
     */
    volume: (one: string, n: string, two: string, m: string) =>
      `${one} landet ${n} signifikante Treffer pro Minute, ${two} ${m}.`,
    defense: (one: string, n: string, two: string, m: string) =>
      `${one} kassiert ${n} signifikante Treffer pro Minute, ${two} ${m}.`,
    accuracy: (one: string, n: string, two: string, m: string) =>
      `${one} bringt ${n} der signifikanten Schlagversuche ins Ziel, ${two} ${m}.`,
    takedowns: (one: string, n: string, two: string, m: string) =>
      `${one} bringt ${n} Takedowns pro 15 Minuten durch, ${two} ${m}.`,
    control: (one: string, n: string, two: string, m: string) =>
      `${one} hat ${n} eines Kampfes die Kontrolle, ${two} ${m}.`,
    /** Years of birth, as "1990". */
    born: (a: string, yearA: string, b: string, yearB: string) =>
      `${a} ist Jahrgang ${yearA}, ${b} Jahrgang ${yearB}.`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer: string, inches: number, shorter: string, otherInches: number) =>
      `${longer} hat eine Reichweite von ${inches}″, ${shorter} von ${otherInches}″.`,
  },
};
