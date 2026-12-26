import { plural } from '@/core/format';
import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in Swedish. Same shape and same rules as `en.ts`: read its header.
 *
 * Swedish typography: a non-breaking space before % and after "nr", a decimal comma. A genitive adds "s" with
 * no apostrophe and nothing after s, x or z. "Our No. 1" as a noun is "vår etta"; a place in a list is "nr 3".
 * "Mästare" is only the UFC's own belt, never the last winner of a title fight.
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

const count = (n: number, one: string, other: string) => `${n} ${plural('sv', n, { one, other })}`;
/** One form for one or several. */
const points = (n: number) => `${n} poäng`;
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "i lättvikt", "i damernas flugvikt", "i catchweight". */
const inDivision = (division: string) => `i ${lower(division)}`;

/** "1", "1 och 2", "1, 2 och 3". */
const list = (items: readonly string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} och ${items.at(-1)}`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'enhälligt domslut',
  decision_split: 'delat domslut',
  decision_majority: 'majoritetsdomslut',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'submission',
  dq: 'diskvalificering',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]} i rond ${round}`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  `Domarna var oense om rond ${list(rounds.map(String))}.`;

const place = (rank: number) => (rank === 0 ? 'mästare' : `nr\u00a0${rank}`);

const COUNT: Readonly<Record<number, string>> = {
  1: 'En',
  2: 'Två',
  3: 'Tre',
  4: 'Fyra',
  5: 'Fem',
  6: 'Sex',
};

const MOVES: Readonly<Record<string, string>> = {
  joined: 'kom dit det året',
  left: 'lämnade det året',
};

export const sv: Words = {
  text: {
    /** Items of one sentence in a row: "1 och 3", "Ana, Bia och Cris". */
    list,
    /** Finished sentences, one after the other. */
    sentences: (parts: readonly string[]) => parts.join(' '),
  },

  /** How a fighter stands, by the name the data gives it. */
  stance: {
    Orthodox: 'Ortodox',
    Southpaw: 'Southpaw',
    Switch: 'Switch',
    'Open Stance': 'Öppen ställning',
    Sideways: 'Sidledes',
  },

  /** Weight classes and ranking lists, by the name the data gives them. */
  division: {
    Flyweight: 'Flugvikt',
    Bantamweight: 'Bantamvikt',
    Featherweight: 'Fjädervikt',
    Lightweight: 'Lättvikt',
    Welterweight: 'Weltervikt',
    Middleweight: 'Mellanvikt',
    'Light Heavyweight': 'Lätt tungvikt',
    Heavyweight: 'Tungvikt',
    "Women's Strawweight": 'Damernas stråvikt',
    "Women's Flyweight": 'Damernas flugvikt',
    "Women's Bantamweight": 'Damernas bantamvikt',
    "Women's Featherweight": 'Damernas fjädervikt',
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": 'Herrarnas pound for pound',
    "Women's pound for pound": 'Damernas pound for pound',
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: 'Catchweight',
    'Catch Weight': 'Catchweight',
    /** The early UFC: no weight limit. */
    'Open Weight': 'Öppen viktklass',
    'Super Heavyweight': 'Supertungvikt',
  },

  story: {
    /** Inside a sentence or after a name: "delat domslut". */
    decision: (method: Decision) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence: "delat domslut", "KO/TKO i rond 5". */
    ending,
    /** The same as the first words of a line: "Delat domslut", "KO/TKO i rond 5". */
    endingAlone: (method: WinMethod, round: number) => capital(ending(method, round)),
    /** One line for a list of fights: "Strickland, delat domslut", "Van, KO/TKO i rond 5". */
    result: (winner: string, method: WinMethod, round: number) =>
      `${winner}, ${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: 'Oavgjort',
    noContest: 'No contest',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name: string, score: number, otherScore: number) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead: "Lika, 28–28". */
    aiEven: (a: number, b: number) => `Lika, ${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a: string, b: string) => `${a} vs. ${b}`,

    /** The title of a fight's page. `a` and `b` in the order of the bout; `winner` and `loser` when it matters. */
    headline: {
      noContest: (a: string, b: string) => `${a} vs. ${b} slutade utan vinnare`,
      draw: (a: string, b: string) => `${a} vs. ${b} slutade oavgjort`,
      dq: (winner: string, loser: string) => `${winner} vann mot ${loser} på diskvalificering`,
      koTko: (winner: string, loser: string, round: number) =>
        `${winner} stoppade ${loser} i rond ${round}`,
      submission: (winner: string, loser: string, round: number) =>
        `${winner} vann mot ${loser} på submission i rond ${round}`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a: string, b: string) => `${a} vs. ${b} avgjordes av en enda rond`,
      split: (a: string, b: string) => `${a} vs. ${b} delade domarna`,
      majority: (winner: string, loser: string) =>
        `${winner} vann knappt mot ${loser}, på två av tre kort`,
      unanimous: (winner: string, loser: string) => `${winner} slog ${loser} på alla tre korten`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round: number) =>
        `Matchen bröts i rond ${round} och räknas officiellt inte för någon av fightrarna.`,
      /**
       * A fight that was stopped. `detail` is how, as the data says it ("Punches", "Rear Naked Choke"; not
       * translated) or null; `time` is the clock of the last round, "4:32".
       */
      finish: (o: { detail: string | null; time: string; round: number; card: CardAtFinish }) => {
        const when = `${o.detail ? `${o.detail}, ` : ''}${o.time} in i rond ${o.round}.`;
        if (o.card.kind === 'none') return when;
        if (o.card.kind === 'even') return `${when} Vår AI-domare hade det lika fram till dess.`;
        return `${when} Vår AI-domare hade ${o.card.name} före ${o.card.untilThen ? 'fram till dess, ' : ''}efter ${count(o.card.rounds, 'rond', 'ronder')}.`;
      },
      noScores:
        'Det finns inga rondpoäng i vår data för den här matchen, så vi visar resultatet och statistiken.',
      unconfirmed: 'Vi kunde inte bekräfta domarnas rondpoäng, så vi visar bara resultatet.',
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round: number, title: boolean) =>
        `Domarna var överens om alla ronder utom en. Rond ${round} delade dem, ${title ? 'och den avgjorde titeln' : 'och den avgjorde matchen'}.`,
      agreed: 'De tre domarna var överens om vem som vann varje rond.',
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: 'Slut före en hel rond',
      notScored: 'Inte dömd av vår AI-domare',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round: number) => `Rond ${round}: avslutet`,
      /** Every judge gave it to `name`. */
      won: (round: number, name: string) => `Rond ${round}: ${name}`,
      split: (round: number) => `Rond ${round}: domarna delade sig`,
      /** Nobody scored it. */
      plain: (round: number) => `Rond ${round}`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round: number, name: string) => `Rond ${round}: ${name} på vårt kort`,
      even: (round: number) => `Rond ${round}: lika`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: 'Ingen av fightrarna träffade med ett signifikant slag.',
      sameStrikes: (landed: number) =>
        `Båda träffade med ${count(landed, 'signifikant slag', 'signifikanta slag')}.`,
      /** `name` landed more. */
      moreStrikes: (name: string, landed: number, otherLanded: number) =>
        `${name} träffade med ${count(landed, 'signifikant slag', 'signifikanta slag')} mot ${otherLanded}.`,
      /** At least one of the four is there. */
      actions: (name: string, did: RoundActions) => {
        const parts = [
          did.knockdowns > 0 && `fick in ${count(did.knockdowns, 'knockdown', 'knockdowns')}`,
          did.takedowns &&
            `lyckades med ${did.takedowns.landed} av ${count(did.takedowns.attempted, 'nedtagning', 'nedtagningar')}`,
          did.control && `hade kontroll i ${did.control}`,
          did.submissions > 0 &&
            `försökte med ${count(did.submissions, 'submission', 'submissions')}`,
        ].filter((part) => typeof part === 'string');
        return `${name} ${list(parts)}.`;
      },
      deduction: (taken: number, name: string) =>
        `Ringdomaren drog av ${points(taken)} för ${name}.`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges: number, name: string) =>
        `Alla ${judges === 3 ? 'tre' : judges} domarna gav den till ${name}.`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides: readonly { name: string; votes: number }[], even: number) =>
        `Domarna: ${[...sides.map((s) => `${s.votes} för ${s.name}`), ...(even > 0 ? [`${even} lika`] : [])].join(', ')}.`,
    },

    /** What moved our AI judge in a round, as the model names it. Lower case: it goes in a list. */
    factors: {
      'head strikes': 'slag mot huvudet',
      'body strikes': 'slag mot kroppen',
      'leg strikes': 'slag mot benen',
      knockdowns: 'knockdowns',
      takedowns: 'nedtagningar',
      'control time': 'kontrolltid',
      'submissions and reversals': 'submissions och reversals',
      'non-significant strikes': 'icke-signifikanta slag',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        'Rena träffar mot huvudet är det lättaste för en domare att se. Räkna dem innan du räknar slagen totalt.',
      'body strikes':
        'Slag mot kroppen får mindre reaktion från publiken, men de räknas också som effektiv striking.',
      'leg strikes':
        'Bensparkar ger mest när de ändrar hur motståndaren rör sig. Titta på ställningen, inte bara på sparken.',
      knockdowns:
        'En knockdown är det tydligaste tecknet på skada i en rond. Domarna väger skada före aktivitet.',
      takedowns:
        'En nedtagning räknas för det den leder till. När den har lyckats, fråga dig vad fightern ovanpå gjorde med positionen.',
      'control time':
        'Att hålla nere någon väger tyngst när det leder till slag eller submissionshot. Det är det domarna tittar på först.',
      'submissions and reversals':
        'Ett submissionsförsök räknas när det sätter motståndaren i verklig fara, även om den tar sig ur.',
      'non-significant strikes':
        'Små slag i clinchen och på marken räknas när inget större händer i ronden.',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: 'Vår AI-domare dömde inte den här matchen. Den behöver fullständig statistik och femminutersronder enligt dagens regler.',
      /** A decision with no official round scores. */
      unconfirmed: 'Vi kunde inte bekräfta de officiella rondpoängen, så här finns bara vårt kort.',
      /** A stopped fight: the official cards were never published. */
      notPublic:
        'Det finns inget offentligt officiellt kort för den här matchen, så här finns bara vårt.',
      disagreed: judgesDisagreed,
      agreed: 'Domarna var överens om vem som vann varje rond.',
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o: { points: number; name: string; round: number; included: boolean }) =>
        `Ringdomaren drog av ${o.points === 1 ? 'en poäng' : `${o.points} poäng`} för ${o.name} i rond ${o.round}${o.included ? ', och alla kort här har det inräknat' : ''}.`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was: our Elo had `me` as the favorite, as the underdog, or neither. */
    draw: {
      favorite: (me: string) =>
        `Vår Elo väntade sig att ${me} skulle vinna, så oavgjort kostar lite.`,
      underdog: (me: string) =>
        `Vår Elo väntade sig att ${me} skulle förlora, så oavgjort hjälper lite.`,
      even: 'Vår Elo såg det här som en jämn match, så oavgjort ändrar inte mycket.',
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me: string) =>
        `Vår Elo väntade sig att ${me} skulle vinna, så vinsten var värd mindre.`,
      lost: (me: string) => `Vår Elo väntade sig att ${me} skulle vinna, så förlusten kostade mer.`,
    },
    favorite: {
      won: (me: string) => `${me} var favorit enligt vår Elo, så vinsten var värd lite mindre.`,
      lost: (me: string) => `${me} var favorit enligt vår Elo, så förlusten kostade lite mer.`,
    },
    even: 'Vår Elo såg det här som en jämn match.',
    underdog: {
      won: (me: string) => `${me} var underdog enligt vår Elo, så vinsten var värd mer.`,
      lost: (me: string) => `${me} var underdog enligt vår Elo, så förlusten kostade lite mindre.`,
    },
    clearUnderdog: {
      won: (me: string) =>
        `Vår Elo väntade sig att ${me} skulle förlora, så vinsten var värd mycket mer.`,
      lost: (me: string) =>
        `Vår Elo väntade sig att ${me} skulle förlora, så förlusten kostade mindre.`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: 'Oavgjort räknas knappt alls.',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: 'Ett avslut väger tyngre än ett jämnt domslut.',
      comeback: (winner: string) =>
        `${winner} låg efter i statistiken utan avslutssekvensen, så det räknades som en vändning, som är värd mindre.`,
      clearFinish: (winner: string) =>
        `${winner} ledde i statistiken och fick avslutet, den sortens vinst som väger tyngst.`,
      closeFinish: (winner: string) =>
        `${winner} fick avslutet i en match som var jämn i statistiken, så det räknades mindre än ett ensidigt.`,
      oneSidedDecision: 'Det var ett ensidigt domslut, som väger nästan lika tungt som ett avslut.',
      decision: 'Ett domslut väger mindre än ett ensidigt avslut.',
      splitDecision: 'Domarna var delade, och ett delat domslut räknas inte för mycket.',
      closeDecision: 'Domarkorten var jämna, och ett jämnt domslut väger mindre.',
    },

    /**
     * A clear win also put the winner ahead of the loser in our ranking. `decision`: it was a unanimous
     * decision, otherwise a finish. `won`: `me` is the one who moved ahead.
     */
    passed: (o: { decision: boolean; me: string; them: string; won: boolean }) =>
      `${o.decision ? 'Domarna var eniga' : 'Vinsten var tydlig'}, så ${o.me} ${o.won ? 'gick också förbi' : 'hamnade också bakom'} ${o.them}.`,
    newToRanking: (me: string) =>
      `${me} var ny i vår ranking, och de första matcherna flyttar siffran mer.`,
    /** The number moved against the result of the fight. */
    otherResults:
      'Siffran reagerar också på andra resultat från samma kväll, och den här gången vägde de tyngre än själva matchen.',
  },

  /** Headlines the home page and a fighter's page write from the data. No full stop unless it has two sentences. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner: string, loser: string) => `${winner} gick just förbi ${loser}`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name: string, gain: number) => `${name} tog ${points(gain)}`,
    /** Next to a leader's Elo of today. */
    atBest: 'På karriärens högsta nivå',
    belowBest: (below: number) => `${points(below)} under karriärens bästa`,
    /**
     * Our AI judge saw another winner. `votes` of the `cards` official cards had `winner` (0 when the cards
     * we have don't say); `ours` is who our AI judge had.
     */
    disagreement: (o: { votes: number; cards: number; winner: string; ours: string }) => {
      const judges =
        o.votes === 0
          ? 'Domarna'
          : o.votes === o.cards && o.cards === 3
            ? 'Alla tre domarna'
            : `${(o.votes <= 3 && COUNT[o.votes]) || o.votes} domare`;
      return `${judges} hade ${o.winner}. Vår AI-domare hade ${o.ours}.`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (rounds: readonly number[]) =>
      `Den såg rond ${list(rounds.map(String))} annorlunda än de flesta av domarna.`,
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
      `Rond ${o.round} gjorde skillnaden. ${o.story} Vår AI-domare gav den till ${o.name} och var ${o.barely ? 'bara ' : ''}${o.sure}\u00a0% säker.`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. `day` is "Oct 24, 2026". */
    career: {
      atPeak: (active: boolean): string =>
        active ? 'På karriärens högsta punkt' : 'Slutade på karriärens högsta punkt',
      belowPeak: (below: number, day: string) => `${points(below)} under toppen från ${day}`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak: number, day: string) => `Toppen: ${peak}, ${day}`,
    },
  },

  /** Who was our No. 1 of a division, year by year. "It" in the title notes is the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "3 år i rad, 2018 till 2020", "1 år, 2021". */
    reign: (o: { years: number; from: number; to: number }) =>
      o.years === 1 ? `1 år, ${o.from}` : `${o.years} år i rad, ${o.from} till ${o.to}`,
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "mästaren". */
    title: {
      none: 'Ingen titelmatch i viktklassen än.',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name: string) => `${name} hade vunnit den.`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o: {
        differed: number;
        years: number;
        who: readonly { name: string; years: readonly number[] }[];
      }) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when = o.differed === o.years ? 'varje år' : `${o.differed} av ${o.years} år`;
        return `Någon annan hade vunnit den ${when}: ${who}.`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year: number) =>
        `Samma fighter hade vunnit den från och med ${year}. Ingen titelmatch före det.`,
      /** `years` of the spell, one or more. */
      same: (years: number): string =>
        years === 1 ? 'Samma fighter hade vunnit den.' : 'Samma fighter hade vunnit den, varje år.',
    },
    /**
     * The opening line of a division's page: how many fighters had an era (three years in a row or more as
     * our No. 1), then the No. 1 of the latest year and the Elo points over our No. 2 (null with no No. 2).
     */
    summary: (o: { eras: number; latest: { name: string; lead: number | null } | null }) => {
      const held =
        o.eras === 0
          ? 'Ingen har varit vår etta tre år i rad än.'
          : `${o.eras === 1 ? 'En fighter har' : `${COUNT[o.eras] ?? o.eras} fighters har`} varit vår etta tre år i rad eller mer.`;
      if (!o.latest) return held;
      const ahead = o.latest.lead === null ? '' : `, ${points(o.latest.lead)} före vår tvåa`;
      return `${held} Den senaste ettan är ${o.latest.name}${ahead}.`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3 (1 no contest)". `record` is "12–3" or "36–19–1". */
    recordWithNoContests: (record: string, noContests: number) =>
      `${record} (${noContests} no contest)`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: 'Alla',
      title: 'Titelmatcher',
      finishes: 'Avslut',
      losses: 'Förluster',
    },
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day: string) => `Sista Elo före karriärslutet, efter matchen ${day}`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day: string) => `Vår Elo efter den senaste matchen som räknades, ${day}`,
      /**
       * An active fighter. `afterLast`: the Elo right after the last fight, when today's is another (results
       * of past opponents keep moving it), else null. `unranked`: under three UFC fights.
       */
      active: (o: { through: string; afterLast: number | null; unranked: boolean }) =>
        [
          `Vår Elo, matcher till och med ${o.through}.`,
          o.afterLast !== null && `Den var ${o.afterLast} direkt efter den senaste matchen.`,
          o.unranked && 'Inte rankad än: det krävs tre UFC-matcher.',
        ]
          .filter(Boolean)
          .join(' '),
    },
  },

  /** Two fighters side by side. Say who our Elo favors, never who will win. */
  matchup: {
    /** What the reader should know before trusting the chance. */
    caveats: {
      menAndWomen: 'Herrar och damer möts aldrig i UFC, så vår Elo kan inte jämföra dem.',
      unrated: 'Vår Elo behöver en rankad match från båda, så det finns ingen vinstchans att visa.',
      weights: 'De går match i olika viktklasser, och vår Elo vet ingenting om storlek.',
      inactive: (name: string) =>
        `${name} är inte aktiv i UFC, så här används Elo efter den senaste matchen som räknades.`,
      newcomer: (name: string) =>
        `${name} är ny i vår ranking, så siffran kan fortfarande röra sig mycket.`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a: string, b: string) => `${a} och ${b}, sida vid sida`,
      tooClose: 'Vår Elo kan inte skilja dem åt',
      clearFavorite: (name: string) => `${name} är klar favorit`,
      edge: (name: string) => `${name} har ett litet övertag`,
    },
    sameElo: 'De har samma Elo, så båda får lika stor chans.',
    /**
     * What the chance means. `ahead` has `apart` Elo points more; `share` is the chance of the one ahead,
     * 50 to 100; `coinFlip`: the two chances are almost the same.
     */
    chance: (o: { ahead: string; apart: number; share: number; coinFlip: boolean }) =>
      [
        `${o.ahead} ligger ${o.apart} Elo-poäng före.`,
        `Av 100 matcher mellan fighters med det här avståndet väntar sig vår Elo att den som ligger före vinner ungefär ${o.share}.`,
        ...(o.coinFlip ? ['Det är nära slantsingling.'] : []),
      ].join(' '),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: 'Inte rankad',
      notRankedLabel: 'i UFC:s egen topp 15',
      champion: 'Mästare',
      /** A place from 1 to 15. */
      place: (rank: number) => `Nr\u00a0${rank}`,
      /**
       * Where the value holds. `division` only when it isn't the fighter's division by our count; `others`
       * are the other divisions the UFC ranks the fighter in (rank 0 is the champion).
       */
      label: (o: {
        division: string | null;
        others: readonly { rank: number; division: string }[];
      }) =>
        [
          `${o.division ? `${inDivision(o.division)}, ` : ''}i UFC:s egen ranking`,
          ...o.others.map((other) => `${place(other.rank)} ${inDivision(other.division)}`),
        ].join(', '),
    },
    /** The same place where the row already says "UFC": "Mästare", "Nr 2", "Nr 1 i lätt tungvikt". */
    officialPlace: (o: { rank: number; division: string | null }) =>
      `${capital(place(o.rank))}${o.division ? ` ${inDivision(o.division)}` : ''}`,
    /** In one line: "UFC-mästare", "UFC nr 2", "UFC nr 1 i lätt tungvikt". Rank 0 is the champion. */
    officialLine: (o: { rank: number; division: string | null }) =>
      `${o.rank === 0 ? 'UFC-mästare' : `UFC ${place(o.rank)}`}${o.division ? ` ${inDivision(o.division)}` : ''}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name, move) => `${name} (${MOVES[move] ?? move})`,
    /** How long a stay lasted. */
    years: {
      span: (from: number, to: number) => `${from} till ${to}`,
      /** Still there. */
      since: (year: number) => `Sedan ${year}`,
      /** We know when it started, not if it goes on. */
      joined: (year: number) => `Kom dit ${year}`,
      until: (year: number) => `Till ${year}`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year: number) => `Där ${year}`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: 'Volym',
      defense: 'Försvar',
      accuracy: 'Träffsäkerhet',
      takedowns: 'Nedtagningar',
      control: 'Kontroll',
      age: 'Ålder',
      reach: 'Räckvidd',
    },
    /** An average with one decimal: "5,2". */
    rate: (value: number) => value.toFixed(1).replace('.', ','),
    /** 0 to 1 as a whole percentage: "45 %". */
    share: (value: number) => `${Math.round(100 * value)}\u00a0%`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a: string, b: string) => `${a} mot ${b}`,
    /** The distance in age, always four or more. */
    years: (years: number) => `${years} år`,
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches: number) => `${inches} tum`,
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. The
     * numbers come written with `rate` or `share`.
     */
    volume: (one: string, n: string, two: string, m: string) =>
      `${one} träffar med ${n} signifikanta slag per minut, ${two} med ${m}.`,
    defense: (one: string, n: string, two: string, m: string) =>
      `${one} tar emot ${n} signifikanta slag per minut, ${two} ${m}.`,
    accuracy: (one: string, n: string, two: string, m: string) =>
      `${one} träffar med ${n} av sina signifikanta slag, ${two} med ${m}.`,
    takedowns: (one: string, n: string, two: string, m: string) =>
      `${one} lyckas med ${n} nedtagningar per 15 minuter, ${two} med ${m}.`,
    control: (one: string, n: string, two: string, m: string) =>
      `${one} har kontroll under ${n} av en match, ${two} under ${m}.`,
    /** Years of birth, as "1990". */
    born: (a: string, yearA: string, b: string, yearB: string) =>
      `${a} är född ${yearA}, ${b} ${yearB}.`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer: string, inches: number, shorter: string, otherInches: number) =>
      `${longer} har en räckvidd på ${inches}″, ${shorter} ${otherInches}″.`,
  },
};
