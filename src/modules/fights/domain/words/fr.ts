import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in French (France). Same shape and same rules as `en.ts`: read its header.
 *
 * French typography: a non-breaking space before : ; ! ? and %, « » for quotes, "n° 1" for "No. 1".
 * A sentence never agrees in gender with a fighter's name ("X a battu Y", never "X est classé"), and never
 * writes "de <name>" (it would need an elision before a vowel).
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

const count = (n: number, one: string, many = `${one}s`) => `${n} ${n < 2 ? one : many}`;
const points = (n: number) => count(n, 'point');
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** "des poids légers"; a list that isn't a weight class reads "en catchweight". */
const ofDivision = (division: string) =>
  /^poids /i.test(division) ? `des ${lower(division)}` : `en ${lower(division)}`;

/** "1", "1 et 2", "1, 2 et 3". */
const list = (items: readonly string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} et ${items.at(-1)}`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'décision unanime',
  decision_split: 'décision partagée',
  decision_majority: 'décision majoritaire',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'soumission',
  dq: 'disqualification',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]} au round ${round}`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  `Les juges n'étaient pas d'accord sur ${rounds.length === 1 ? 'le round' : 'les rounds'} ${list(rounds.map(String))}.`;

/** The UFC's belt is "ceinture": it has no gender, and it is never the last winner of a title fight. */
const place = (rank: number) => (rank === 0 ? 'ceinture' : `n°\u00a0${rank}`);

const COUNT: Readonly<Record<number, string>> = {
  1: 'Un',
  2: 'Deux',
  3: 'Trois',
  4: 'Quatre',
  5: 'Cinq',
  6: 'Six',
};

const MOVES: Readonly<Record<string, string>> = {
  joined: 'arrivée cette année-là',
  left: 'départ cette année-là',
};

export const fr: Words = {
  text: {
    /** Items of one sentence in a row: "1 et 3", "Ana, Bia et Cris". */
    list,
    /** Finished sentences, one after the other. */
    sentences: (parts: readonly string[]) => parts.join(' '),
  },

  /** How a fighter stands, by the name the data gives it. */
  stance: {
    Orthodox: 'Orthodoxe',
    Southpaw: 'Fausse garde',
    Switch: 'Switch',
    'Open Stance': 'Garde ouverte',
    Sideways: 'De profil',
  },

  /** Weight classes and ranking lists, by the name the data gives them. */
  division: {
    Flyweight: 'Poids mouches',
    Bantamweight: 'Poids coqs',
    Featherweight: 'Poids plumes',
    Lightweight: 'Poids légers',
    Welterweight: 'Poids welters',
    Middleweight: 'Poids moyens',
    'Light Heavyweight': 'Poids mi-lourds',
    Heavyweight: 'Poids lourds',
    "Women's Strawweight": 'Poids pailles femmes',
    "Women's Flyweight": 'Poids mouches femmes',
    "Women's Bantamweight": 'Poids coqs femmes',
    "Women's Featherweight": 'Poids plumes femmes',
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": 'Pound for pound hommes',
    "Women's pound for pound": 'Pound for pound femmes',
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: 'Catchweight',
    'Catch Weight': 'Catchweight',
    /** The early UFC: no weight limit. */
    'Open Weight': 'Open weight',
    'Super Heavyweight': 'Poids super-lourds',
  },

  story: {
    /** Inside a sentence or after a name: "décision partagée". */
    decision: (method: Decision) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence. */
    ending,
    /** The same as the first words of a line. */
    endingAlone: (method: WinMethod, round: number) => capital(ending(method, round)),
    /** One line for a list of fights: "Strickland, décision partagée", "Van, KO/TKO au round 5". */
    result: (winner: string, method: WinMethod, round: number) =>
      `${winner}, ${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: 'Nul',
    noContest: 'No contest',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name: string, score: number, otherScore: number) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead. */
    aiEven: (a: number, b: number) => `Égalité, ${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a: string, b: string) => `${a} vs ${b}`,

    /** The title of a fight's page. `a` and `b` in the order of the bout; `winner` and `loser` when it matters. */
    headline: {
      noContest: (a: string, b: string) => `${a} vs ${b} s'est terminé sans vainqueur`,
      draw: (a: string, b: string) => `${a} vs ${b} s'est terminé sur un nul`,
      dq: (winner: string, loser: string) => `${winner} a battu ${loser} par disqualification`,
      koTko: (winner: string, loser: string, round: number) =>
        `${winner} a stoppé ${loser} au round ${round}`,
      submission: (winner: string, loser: string, round: number) =>
        `${winner} a soumis ${loser} au round ${round}`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a: string, b: string) => `${a} vs ${b} s'est joué sur un seul round`,
      split: (a: string, b: string) => `${a} vs ${b} a divisé les juges`,
      majority: (winner: string, loser: string) =>
        `${winner} a devancé ${loser} sur deux cartes sur trois`,
      unanimous: (winner: string, loser: string) =>
        `${winner} a battu ${loser} sur les trois cartes`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round: number) =>
        `Le combat a été arrêté au round ${round} et, officiellement, ne compte pour aucun des deux.`,
      /**
       * A fight that was stopped. `detail` is how, as the data says it ("Punches", "Rear Naked Choke"; not
       * translated) or null; `time` is the clock of the last round, "4:32".
       */
      finish: (o: { detail: string | null; time: string; round: number; card: CardAtFinish }) => {
        const when = `${o.detail ? `${o.detail}, à` : 'À'} ${o.time} du round ${o.round}.`;
        if (o.card.kind === 'none') return when;
        if (o.card.kind === 'even') return `${when} Notre juge IA avait une égalité jusque-là.`;
        return `${when} Notre juge IA donnait l'avantage à ${o.card.name} ${o.card.untilThen ? 'jusque-là, ' : ''}après ${count(o.card.rounds, 'round')}.`;
      },
      noScores:
        "Aucun score par round n'est enregistré pour ce combat\u00a0: nous montrons donc le résultat et les stats.",
      unconfirmed:
        "Nous n'avons pas pu confirmer les scores des juges round par round\u00a0: nous ne montrons donc que le résultat.",
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round: number, title: boolean) =>
        `Les juges étaient d'accord sur tous les rounds sauf un. Le round ${round} les a divisés, et il a décidé ${title ? 'du titre' : 'du combat'}.`,
      agreed: "Les trois juges étaient d'accord sur le vainqueur de chaque round.",
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: 'Terminé avant un round complet',
      notScored: 'Pas noté par notre juge IA',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round: number) => `Round ${round}\u00a0: le finish`,
      /** Every judge gave it to `name`. */
      won: (round: number, name: string) => `Round ${round}\u00a0: ${name}`,
      split: (round: number) => `Round ${round}\u00a0: juges partagés`,
      /** Nobody scored it. */
      plain: (round: number) => `Round ${round}`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round: number, name: string) => `Round ${round}\u00a0: ${name} sur notre carte`,
      even: (round: number) => `Round ${round}\u00a0: égalité`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: "Aucune frappe significative, d'un côté comme de l'autre.",
      sameStrikes: (landed: number) =>
        `${count(landed, 'frappe significative', 'frappes significatives')} de chaque côté.`,
      /** `name` landed more. */
      moreStrikes: (name: string, landed: number, otherLanded: number) =>
        `${name} a touché ${count(landed, 'frappe significative', 'frappes significatives')}, contre ${otherLanded}.`,
      /** At least one of the four is there. */
      actions: (name: string, did: RoundActions) => {
        const parts = [
          did.knockdowns > 0 && `a obtenu ${count(did.knockdowns, 'knockdown')}`,
          did.takedowns &&
            `a réussi ${did.takedowns.landed} ${did.takedowns.landed < 2 ? 'takedown' : 'takedowns'} sur ${did.takedowns.attempted}`,
          did.control && `a gardé le contrôle pendant ${did.control}`,
          did.submissions > 0 && `a tenté ${count(did.submissions, 'soumission')}`,
        ].filter((part) => typeof part === 'string');
        return `${name} ${list(parts)}.`;
      },
      deduction: (taken: number, name: string) => `L'arbitre a retiré ${points(taken)} à ${name}.`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges: number, name: string) =>
        `Les ${judges === 3 ? 'trois' : judges} juges l'ont donné à ${name}.`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides: readonly { name: string; votes: number }[], even: number) =>
        `Juges\u00a0: ${[...sides.map((s) => `${s.votes} pour ${s.name}`), ...(even > 0 ? [`${even} pour une égalité`] : [])].join(', ')}.`,
    },

    /** What moved our AI judge in a round, as the model names it. Lower case: it goes in a list. */
    factors: {
      'head strikes': 'frappes à la tête',
      'body strikes': 'frappes au corps',
      'leg strikes': 'frappes aux jambes',
      knockdowns: 'knockdowns',
      takedowns: 'takedowns',
      'control time': 'temps de contrôle',
      'submissions and reversals': 'soumissions et renversements',
      'non-significant strikes': 'frappes non significatives',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        "Les coups nets à la tête sont ce qu'un juge voit le plus facilement. Comptez-les avant de compter le total des coups de poing.",
      'body strikes':
        'Les coups au corps font moins réagir le public, mais ils comptent aussi comme des frappes efficaces.',
      'leg strikes':
        "Les low kicks pèsent le plus quand ils changent la façon de bouger de l'adversaire. Regardez la garde, pas seulement le coup de pied.",
      knockdowns:
        "Un knockdown est le signe de dégâts le plus clair d'un round. Les juges regardent les dégâts avant l'activité.",
      takedowns:
        "Un takedown compte pour ce qu'il amène. Une fois réussi, demandez-vous ce que le combattant du dessus a fait de la position.",
      'control time':
        "Maintenir quelqu'un au sol compte surtout quand ça amène des frappes ou des menaces de soumission. C'est ce que les juges regardent en premier.",
      'submissions and reversals':
        "Une tentative de soumission compte quand elle met l'adversaire en vrai danger, même si l'adversaire s'en sort.",
      'non-significant strikes':
        'Les petits coups au clinch et au sol finissent par peser quand rien de plus gros ne se passe dans le round.',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: "Notre juge IA n'a pas noté ce combat. Il lui faut des stats complètes et des rounds de cinq minutes selon les règles actuelles.",
      /** A decision with no official round scores. */
      unconfirmed:
        "Nous n'avons pas pu confirmer les scores officiels round par round\u00a0: seule notre carte est ici.",
      /** A stopped fight: the official cards were never published. */
      notPublic:
        "Il n'existe pas de carte officielle publique pour ce combat\u00a0: seule la nôtre est ici.",
      disagreed: judgesDisagreed,
      agreed: "Les juges étaient d'accord sur le vainqueur de chaque round.",
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o: { points: number; name: string; round: number; included: boolean }) =>
        `L'arbitre a retiré ${o.points === 1 ? 'un point' : `${o.points} points`} à ${o.name} au round ${o.round}${o.included ? ', et toutes les cartes ici en tiennent compte' : ''}.`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was: our Elo had `me` as the favorite, as the underdog, or neither. */
    draw: {
      favorite: (me: string) => `Notre Elo voyait ${me} gagner, donc un nul coûte un peu.`,
      underdog: (me: string) => `Notre Elo voyait ${me} perdre, donc un nul rapporte un peu.`,
      even: 'Notre Elo voyait un combat équilibré, donc un nul ne change pas grand-chose.',
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me: string) => `Notre Elo voyait ${me} gagner, donc la victoire a moins rapporté.`,
      lost: (me: string) => `Notre Elo voyait ${me} gagner, donc la défaite a coûté plus cher.`,
    },
    favorite: {
      won: (me: string) =>
        `Notre Elo penchait pour ${me}, donc la victoire a rapporté un peu moins.`,
      lost: (me: string) => `Notre Elo penchait pour ${me}, donc la défaite a coûté un peu plus.`,
    },
    even: 'Notre Elo voyait un combat équilibré.',
    underdog: {
      won: (me: string) => `Notre Elo voyait ${me} en outsider, donc la victoire a rapporté plus.`,
      lost: (me: string) =>
        `Notre Elo voyait ${me} en outsider, donc la défaite a coûté un peu moins.`,
    },
    clearUnderdog: {
      won: (me: string) =>
        `Notre Elo voyait ${me} perdre, donc la victoire a rapporté beaucoup plus.`,
      lost: (me: string) => `Notre Elo voyait ${me} perdre, donc la défaite a moins coûté.`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: 'Un nul ne compte presque pas.',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: "Un finish compte plus qu'une décision serrée.",
      comeback: (winner: string) =>
        `Sans la séquence finale, ${winner} était derrière aux stats\u00a0: la victoire a donc compté comme un renversement de situation, qui vaut moins.`,
      clearFinish: (winner: string) =>
        `${winner} menait aux stats et a décroché le finish\u00a0: le type de victoire qui compte le plus.`,
      closeFinish: (winner: string) =>
        `${winner} a décroché le finish dans un combat serré aux stats\u00a0: il a donc moins compté qu'un finish à sens unique.`,
      oneSidedDecision:
        "C'était une décision à sens unique, qui compte presque autant qu'un finish.",
      decision: "Une décision compte moins qu'un finish à sens unique.",
      splitDecision: 'Les juges étaient partagés, et une décision partagée compte peu.',
      closeDecision: 'Les cartes étaient serrées, et une décision serrée compte moins.',
    },

    /**
     * A clear win also put the winner ahead of the loser in our ranking. `decision`: it was a unanimous
     * decision, otherwise a finish. `won`: `me` is the one who moved ahead.
     */
    passed: (o: { decision: boolean; me: string; them: string; won: boolean }) =>
      `${o.decision ? 'Les juges étaient unanimes' : 'La victoire était nette'}\u00a0: ${o.me} ${o.won ? 'passe donc aussi devant' : 'recule donc aussi derrière'} ${o.them}.`,
    newToRanking: (me: string) =>
      `${me} venait d'entrer dans notre classement, et les premiers combats font plus bouger le chiffre.`,
    /** The number moved against the result of the fight. */
    otherResults:
      'Le chiffre réagit aussi aux autres résultats de la soirée, et cette fois ils ont pesé plus lourd que le combat lui-même.',
  },

  /** Headlines the home page and a fighter's page write from the data. No full stop unless it has two sentences. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner: string, loser: string) => `${winner} vient de passer devant ${loser}`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name: string, gain: number) => `${name} a pris ${points(gain)}`,
    /** Next to a leader's Elo of today. */
    atBest: 'Au plus haut en carrière',
    belowBest: (below: number) => `${points(below)} sous son meilleur Elo en carrière`,
    /**
     * Our AI judge saw another winner. `votes` of the `cards` official cards had `winner` (0 when the cards
     * we have don't say); `ours` is who our AI judge had.
     */
    disagreement: (o: { votes: number; cards: number; winner: string; ours: string }) => {
      const judges =
        o.votes === 0
          ? 'Les juges ont'
          : o.votes === o.cards && o.cards === 3
            ? 'Les trois juges ont'
            : o.votes === 1
              ? 'Un juge a'
              : `${(o.votes <= 3 && COUNT[o.votes]) || o.votes} juges ont`;
      return `${judges} donné la victoire à ${o.winner}. Notre juge IA, à ${o.ours}.`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (rounds: readonly number[]) =>
      `Il a vu les rounds ${list(rounds.map(String))} autrement que la majorité des juges.`,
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
      `Le round ${o.round} a fait la différence. ${o.story} Notre juge IA l'a donné à ${o.name}, avec ${o.barely ? 'seulement ' : ''}${o.sure}\u00a0% de certitude.`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. `day` is "24 oct. 2026". */
    career: {
      atPeak: (active: boolean) =>
        active ? 'Au plus haut de sa carrière' : 'Départ au plus haut de sa carrière',
      belowPeak: (below: number, day: string) => `${points(below)} sous le pic du ${day}`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak: number, day: string) => `Le pic\u00a0: ${peak}, le ${day}`,
    },
  },

  /** Who was our No. 1 of a division, year by year. "It" in the title notes is the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "3 ans de suite, de 2018 à 2020", "1 an, 2021". */
    reign: (o: { years: number; from: number; to: number }) =>
      o.years === 1 ? `1 an, ${o.from}` : `${o.years} ans de suite, de ${o.from} à ${o.to}`,
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "the champion". */
    title: {
      none: 'Pas encore de combat pour le titre dans la catégorie.',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name: string) => `${name} l'avait remporté.`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o: {
        differed: number;
        years: number;
        who: readonly { name: string; years: readonly number[] }[];
      }) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when =
          o.differed === o.years
            ? 'chaque année'
            : `${o.differed} ${o.differed < 2 ? 'année' : 'années'} sur ${o.years}`;
        return `Quelqu'un d'autre l'avait remporté ${when}\u00a0: ${who}.`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year: number) =>
        `La même personne l'avait remporté à partir de ${year}. Pas de combat pour le titre avant.`,
      /** `years` of the spell, one or more. */
      same: (years: number) =>
        years === 1
          ? "La même personne l'avait remporté."
          : "La même personne l'avait remporté, chaque année.",
    },
    /**
     * The opening line of a division's page: how many fighters had an era (three years in a row or more as
     * our No. 1), then the No. 1 of the latest year and the Elo points over our No. 2 (null with no No. 2).
     */
    summary: (o: { eras: number; latest: { name: string; lead: number | null } | null }) => {
      const held =
        o.eras === 0
          ? "Personne n'a encore été notre n°\u00a01 trois ans de suite."
          : `${o.eras === 1 ? 'Une seule personne a été' : `${COUNT[o.eras] ?? o.eras} personnes ont été`} notre n°\u00a01 trois ans de suite ou plus.`;
      if (!o.latest) return held;
      const ahead =
        o.latest.lead === null
          ? ''
          : `, avec ${points(o.latest.lead)} d'avance sur notre n°\u00a02`;
      return `${held} Le dernier n°\u00a01 en date\u00a0: ${o.latest.name}${ahead}.`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3 (1 no contest)". `record` is "12–3" or "36–19–1". */
    recordWithNoContests: (record: string, noContests: number) =>
      `${record} (${count(noContests, 'no contest')})`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: 'Tous',
      title: 'Pour le titre',
      finishes: 'Finishs',
      losses: 'Défaites',
    },
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day: string) => `Elo final avant la retraite, après le combat du ${day}`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day: string) => `Notre Elo après le dernier combat pris en compte, le ${day}`,
      /**
       * An active fighter. `afterLast`: the Elo right after the last fight, when today's is another (results
       * of past opponents keep moving it), else null. `unranked`: under three UFC fights.
       */
      active: (o: { through: string; afterLast: number | null; unranked: boolean }) =>
        [
          `Notre Elo, combats jusqu'au ${o.through}.`,
          o.afterLast !== null && `Il était de ${o.afterLast} juste après le dernier combat.`,
          o.unranked && 'Pas encore au classement\u00a0: il faut trois combats UFC.',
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
        "Hommes et femmes ne s'affrontent jamais à l'UFC\u00a0: notre Elo ne peut donc pas les comparer.",
      unrated:
        "Notre Elo a besoin d'un combat noté de chaque côté\u00a0: il n'y a donc pas de chances à afficher.",
      weights:
        'Ces deux noms combattent à des poids différents, et notre Elo ne sait rien du gabarit.',
      inactive: (name: string) =>
        `${name} n'est pas en activité à l'UFC\u00a0: on utilise donc l'Elo d'après le dernier combat pris en compte.`,
      newcomer: (name: string) =>
        `${name} vient d'entrer dans notre classement\u00a0: le chiffre peut encore beaucoup bouger.`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a: string, b: string) => `${a} et ${b}, côte à côte`,
      tooClose: 'Notre Elo ne les départage pas',
      clearFavorite: (name: string) => `Notre Elo penche nettement pour ${name}`,
      edge: (name: string) => `Notre Elo penche un peu pour ${name}`,
    },
    sameElo: 'Même Elo des deux côtés\u00a0: les chances sont donc égales.',
    /**
     * What the chance means. `ahead` has `apart` Elo points more; `share` is the chance of the one ahead,
     * 50 to 100; `coinFlip`: the two chances are almost the same.
     */
    chance: (o: { ahead: string; apart: number; share: number; coinFlip: boolean }) =>
      [
        `${o.ahead} a ${o.apart} ${o.apart < 2 ? 'point' : 'points'} Elo d'avance.`,
        `Sur 100 combats entre deux combattants séparés par un tel écart, notre Elo s'attend à ce que le mieux noté en gagne environ ${o.share}.`,
        ...(o.coinFlip ? ["C'est proche d'un pile ou face."] : []),
      ].join(' '),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: 'Hors classement',
      notRankedLabel: "top 15 officiel de l'UFC",
      champion: 'Ceinture',
      /** A place from 1 to 15. */
      place: (rank: number) => `N°\u00a0${rank}`,
      /**
       * Where the value holds. `division` only when it isn't the fighter's division by our count; `others`
       * are the other divisions the UFC ranks the fighter in (rank 0 is the champion).
       */
      label: (o: {
        division: string | null;
        others: readonly { rank: number; division: string }[];
      }) =>
        [
          `${o.division ? `${ofDivision(o.division)}, ` : ''}au classement officiel de l'UFC`,
          ...o.others.map((other) => `${place(other.rank)} ${ofDivision(other.division)}`),
        ].join(', '),
    },
    /** The same place where the row already says "UFC": "Ceinture", "N° 2", "N° 1 des poids mi-lourds". */
    officialPlace: (o: { rank: number; division: string | null }) =>
      `${capital(place(o.rank))}${o.division ? ` ${ofDivision(o.division)}` : ''}`,
    /** In one line: "Ceinture UFC", "N° 2 UFC", "N° 1 UFC des poids mi-lourds". Rank 0 is the champion. */
    officialLine: (o: { rank: number; division: string | null }) =>
      `${capital(place(o.rank))} UFC${o.division ? ` ${ofDivision(o.division)}` : ''}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name, move) => `${name} (${MOVES[move] ?? move})`,
    /** How long a stay lasted. */
    years: {
      span: (from: number, to: number) => `De ${from} à ${to}`,
      /** Still there. */
      since: (year: number) => `Depuis ${year}`,
      /** We know when it started, not if it goes on. */
      joined: (year: number) => `Arrivée en ${year}`,
      until: (year: number) => `Jusqu'en ${year}`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year: number) => `Sur place en ${year}`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: 'Volume',
      defense: 'Défense',
      accuracy: 'Précision',
      takedowns: 'Takedowns',
      control: 'Contrôle',
      age: 'Âge',
      reach: 'Allonge',
    },
    /** An average with one decimal: "5,2". */
    rate: (value: number) => value.toFixed(1).replace('.', ','),
    /** 0 to 1 as a whole percentage: "45 %". */
    share: (value: number) => `${Math.round(100 * value)}\u00a0%`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a: string, b: string) => `${a} vs ${b}`,
    /** The distance in age, always four or more. */
    years: (years: number) => `${years} ans`,
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches: number) => `${inches} pouces`,
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. The
     * numbers come written with `rate` or `share`.
     */
    volume: (one: string, n: string, two: string, m: string) =>
      `${one} touche ${n} frappes significatives par minute, ${two} ${m}.`,
    defense: (one: string, n: string, two: string, m: string) =>
      `${one} encaisse ${n} frappes significatives par minute, ${two} ${m}.`,
    accuracy: (one: string, n: string, two: string, m: string) =>
      `${one} touche avec ${n} de ses frappes significatives, ${two} avec ${m}.`,
    takedowns: (one: string, n: string, two: string, m: string) =>
      `${one} réussit ${n} takedowns par 15 minutes, ${two} ${m}.`,
    control: (one: string, n: string, two: string, m: string) =>
      `${one} passe ${n} d'un combat à contrôler, ${two} ${m}.`,
    /** Years of birth, as "1990". */
    born: (a: string, yearA: string, b: string, yearB: string) =>
      `Année de naissance\u00a0: ${yearA} pour ${a}, ${yearB} pour ${b}.`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer: string, inches: number, shorter: string, otherInches: number) =>
      `${longer} a une allonge de ${inches}″, ${shorter} de ${otherInches}″.`,
  },
};
