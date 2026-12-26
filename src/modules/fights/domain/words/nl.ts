import { plural } from '@/core/format';
import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in Dutch. Same shape and same rules as `en.ts`: read its header.
 *
 * Dutch notes: the reader is "je"; a place in a list is "nr. 1"; a division after a preposition reads
 * "in het lichtgewicht" (`inDivision`); "jaar" keeps its singular after a number ("3 jaar"). The last
 * winner of a title fight is never "de kampioen": that word is only for the UFC's own belt.
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

const count = (n: number, one: string, many: string) =>
  `${n} ${plural('nl', n, { one, other: many })}`;
const points = (n: number) => count(n, 'punt', 'punten');
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** "in het lichtgewicht"; a list that isn't a weight class reads "in catchweight". */
const inDivision = (division: string) =>
  /gewicht/i.test(division) ? `in het ${lower(division)}` : `in ${lower(division)}`;

/** "1", "1 en 2", "1, 2 en 3". */
const list = (items: readonly string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} en ${items.at(-1)}`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'unanieme beslissing',
  decision_split: 'verdeelde beslissing',
  decision_majority: 'meerderheidsbeslissing',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'submission',
  dq: 'diskwalificatie',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]} in ronde ${round}`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  `De juryleden waren het oneens over ${rounds.length === 1 ? 'ronde' : 'de rondes'} ${list(rounds.map(String))}.`;

/** The UFC's own belt: the only place where "kampioen" is used. */
const place = (rank: number) => (rank === 0 ? 'kampioen' : `nr. ${rank}`);

const COUNT: Readonly<Record<number, string>> = {
  1: 'Eén',
  2: 'Twee',
  3: 'Drie',
  4: 'Vier',
  5: 'Vijf',
  6: 'Zes',
};

const MOVES: Readonly<Record<string, string>> = {
  joined: 'kwam erbij dat jaar',
  left: 'vertrok dat jaar',
};

export const nl: Words = {
  text: {
    /** Items of one sentence in a row: "1 en 3", "Ana, Bia en Cris". */
    list,
    /** Finished sentences, one after the other. */
    sentences: (parts: readonly string[]) => parts.join(' '),
  },

  /** How a fighter stands, by the name the data gives it. */
  stance: {
    Orthodox: 'Orthodox',
    Southpaw: 'Southpaw',
    Switch: 'Switch',
    'Open Stance': 'Open stand',
    Sideways: 'Zijwaarts',
  },

  /** Weight classes and ranking lists, by the name the data gives them. */
  division: {
    Flyweight: 'Vlieggewicht',
    Bantamweight: 'Bantamgewicht',
    Featherweight: 'Vedergewicht',
    Lightweight: 'Lichtgewicht',
    Welterweight: 'Weltergewicht',
    Middleweight: 'Middengewicht',
    'Light Heavyweight': 'Halfzwaargewicht',
    Heavyweight: 'Zwaargewicht',
    "Women's Strawweight": 'Strogewicht vrouwen',
    "Women's Flyweight": 'Vlieggewicht vrouwen',
    "Women's Bantamweight": 'Bantamgewicht vrouwen',
    "Women's Featherweight": 'Vedergewicht vrouwen',
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": 'Pound for pound mannen',
    "Women's pound for pound": 'Pound for pound vrouwen',
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: 'Catchweight',
    'Catch Weight': 'Catchweight',
    /** The early UFC: no weight limit. */
    'Open Weight': 'Open gewicht',
    'Super Heavyweight': 'Superzwaargewicht',
  },

  story: {
    /** Inside a sentence or after a name: "verdeelde beslissing". */
    decision: (method: Decision) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence: "verdeelde beslissing", "KO/TKO in ronde 5". */
    ending,
    /** The same as the first words of a line: "Verdeelde beslissing", "KO/TKO in ronde 5". */
    endingAlone: (method: WinMethod, round: number) => capital(ending(method, round)),
    /** One line for a list of fights: "Strickland, verdeelde beslissing", "Van, KO/TKO in ronde 5". */
    result: (winner: string, method: WinMethod, round: number) =>
      `${winner}, ${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: 'Gelijkspel',
    noContest: 'No contest',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name: string, score: number, otherScore: number) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead: "Gelijk, 28–28". */
    aiEven: (a: number, b: number) => `Gelijk, ${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a: string, b: string) => `${a} vs. ${b}`,

    /** The title of a fight's page. `a` and `b` in the order of the bout; `winner` and `loser` when it matters. */
    headline: {
      noContest: (a: string, b: string) => `${a} vs. ${b} eindigde zonder winnaar`,
      draw: (a: string, b: string) => `${a} vs. ${b} eindigde in een gelijkspel`,
      dq: (winner: string, loser: string) => `${winner} won van ${loser} door diskwalificatie`,
      koTko: (winner: string, loser: string, round: number) =>
        `${winner} stopte ${loser} in ronde ${round}`,
      submission: (winner: string, loser: string, round: number) =>
        `${winner} dwong ${loser} tot opgave in ronde ${round}`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a: string, b: string) => `${a} vs. ${b} draaide om één ronde`,
      split: (a: string, b: string) => `${a} vs. ${b} verdeelde de juryleden`,
      majority: (winner: string, loser: string) =>
        `${winner} won nipt van ${loser}, op twee van de drie kaarten`,
      unanimous: (winner: string, loser: string) =>
        `${winner} won van ${loser} op alle drie de kaarten`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round: number) =>
        `Het gevecht werd in ronde ${round} gestopt en telt officieel voor geen van beide vechters.`,
      /**
       * A fight that was stopped. `detail` is how, as the data says it ("Punches", "Rear Naked Choke"; not
       * translated) or null; `time` is the clock of the last round, "4:32".
       */
      finish: (o: { detail: string | null; time: string; round: number; card: CardAtFinish }) => {
        const when = `${o.detail ? `${o.detail}, ` : ''}${o.time} in ronde ${o.round}.`;
        if (o.card.kind === 'none') return when;
        if (o.card.kind === 'even') return `${when} Ons AI-jurylid had het tot dan toe gelijk.`;
        return `${when} Bij ons AI-jurylid stond ${o.card.name} ${o.card.untilThen ? 'tot dan toe ' : ''}voor na ${count(o.card.rounds, 'ronde', 'rondes')}.`;
      },
      noScores:
        'Van dit gevecht zijn geen rondescores bekend, dus we tonen de uitslag en de statistieken.',
      unconfirmed:
        'We konden de rondescores van de juryleden niet bevestigen, dus we tonen alleen de uitslag.',
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round: number, title: boolean) =>
        `De juryleden waren het over elke ronde eens, op één na. Ronde ${round} verdeelde hen, ${title ? 'en die besliste de titel' : 'en die besliste het gevecht'}.`,
      agreed: 'De drie juryleden waren het eens over wie elke ronde won.',
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: 'Geëindigd voor er een volle ronde was',
      notScored: 'Niet gescoord door ons AI-jurylid',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round: number) => `Ronde ${round}: de finish`,
      /** Every judge gave it to `name`. */
      won: (round: number, name: string) => `Ronde ${round}: ${name}`,
      split: (round: number) => `Ronde ${round}: de juryleden verdeeld`,
      /** Nobody scored it. */
      plain: (round: number) => `Ronde ${round}`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round: number, name: string) => `Ronde ${round}: ${name} op onze kaart`,
      even: (round: number) => `Ronde ${round}: gelijk`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: 'Geen van beide vechters plaatste een significante treffer.',
      sameStrikes: (landed: number) =>
        `Beiden plaatsten ${count(landed, 'significante treffer', 'significante treffers')}.`,
      /** `name` landed more. */
      moreStrikes: (name: string, landed: number, otherLanded: number) =>
        `${name} plaatste ${count(landed, 'significante treffer', 'significante treffers')} tegen ${otherLanded}.`,
      /** At least one of the four is there. */
      actions: (name: string, did: RoundActions) => {
        const parts = [
          did.knockdowns > 0 && `scoorde ${count(did.knockdowns, 'knockdown', 'knockdowns')}`,
          did.takedowns &&
            `voltooide ${did.takedowns.landed} van ${count(did.takedowns.attempted, 'takedown', 'takedowns')}`,
          did.control && `had ${did.control} lang de controle`,
          did.submissions > 0 && `probeerde ${count(did.submissions, 'submission', 'submissions')}`,
        ].filter((part) => typeof part === 'string');
        return `${name} ${list(parts)}.`;
      },
      deduction: (taken: number, name: string) =>
        `De scheidsrechter trok ${points(taken)} af bij ${name}.`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges: number, name: string) =>
        `${judges === 3 ? 'Alle drie de' : `Alle ${judges}`} juryleden gaven de ronde aan ${name}.`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides: readonly { name: string; votes: number }[], even: number) =>
        `Juryleden: ${[...sides.map((s) => `${s.votes} voor ${s.name}`), ...(even > 0 ? [`${even} gelijk`] : [])].join(', ')}.`,
    },

    /** What moved our AI judge in a round, as the model names it. Lower case: it goes in a list. */
    factors: {
      'head strikes': 'treffers op het hoofd',
      'body strikes': 'treffers op het lichaam',
      'leg strikes': 'treffers op de benen',
      knockdowns: 'knockdowns',
      takedowns: 'takedowns',
      'control time': 'controletijd',
      'submissions and reversals': 'submissions en reversals',
      'non-significant strikes': 'niet-significante treffers',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        'Zuivere treffers op het hoofd zijn voor een jurylid het makkelijkst te zien. Tel die voordat je het totaal aan stoten telt.',
      'body strikes':
        'Treffers op het lichaam krijgen minder reactie van het publiek, maar ze tellen net zo goed als effectief slagwerk.',
      'leg strikes':
        'Trappen op de benen scoren het meest als ze veranderen hoe de andere vechter beweegt. Let op de houding, niet alleen op de trap.',
      knockdowns:
        'Een knockdown is het duidelijkste teken van schade in een ronde. Juryleden wegen schade zwaarder dan activiteit.',
      takedowns:
        'Een takedown scoort om wat erop volgt. Vraag je, als hij lukt, af wat de vechter bovenop met de positie deed.',
      'control time':
        'Iemand op de grond houden telt het meest als het tot treffers of dreigende submissions leidt. Daar kijken juryleden het eerst naar.',
      'submissions and reversals':
        'Een submissionpoging telt als ze de andere vechter echt in gevaar brengt, ook als die ontsnapt.',
      'non-significant strikes':
        'Kleine treffers in de clinch en op de grond tellen op als er in de ronde niets groters gebeurt.',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: 'Ons AI-jurylid heeft dit gevecht niet gescoord. Het heeft complete statistieken nodig en rondes van vijf minuten onder de huidige regels.',
      /** A decision with no official round scores. */
      unconfirmed:
        'We konden de officiële rondescores niet bevestigen, dus hier staat alleen onze kaart.',
      /** A stopped fight: the official cards were never published. */
      notPublic: 'Van dit gevecht is geen officiële kaart openbaar, dus hier staat alleen de onze.',
      disagreed: judgesDisagreed,
      agreed: 'De juryleden waren het eens over wie elke ronde won.',
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o: { points: number; name: string; round: number; included: boolean }) =>
        `De scheidsrechter trok in ronde ${o.round} ${o.points === 1 ? 'een punt' : `${o.points} punten`} af bij ${o.name}${o.included ? ', en elke kaart hier heeft dat al verwerkt' : ''}.`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was: our Elo had `me` as the favorite, as the underdog, or neither. */
    draw: {
      favorite: (me: string) =>
        `Onze Elo verwachtte dat ${me} zou winnen, dus een gelijkspel kost een beetje.`,
      underdog: (me: string) =>
        `Onze Elo verwachtte dat ${me} zou verliezen, dus een gelijkspel helpt een beetje.`,
      even: 'Onze Elo zag dit als een gelijkopgaand gevecht, dus een gelijkspel verandert weinig.',
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me: string) =>
        `Onze Elo verwachtte dat ${me} zou winnen, dus de zege was minder waard.`,
      lost: (me: string) =>
        `Onze Elo verwachtte dat ${me} zou winnen, dus de nederlaag kostte meer.`,
    },
    favorite: {
      won: (me: string) =>
        `${me} was volgens onze Elo de favoriet, dus de zege was iets minder waard.`,
      lost: (me: string) =>
        `${me} was volgens onze Elo de favoriet, dus de nederlaag kostte iets meer.`,
    },
    even: 'Onze Elo zag dit als een gelijkopgaand gevecht.',
    underdog: {
      won: (me: string) => `${me} was volgens onze Elo de underdog, dus de zege was meer waard.`,
      lost: (me: string) =>
        `${me} was volgens onze Elo de underdog, dus de nederlaag kostte iets minder.`,
    },
    clearUnderdog: {
      won: (me: string) =>
        `Onze Elo verwachtte dat ${me} zou verliezen, dus de zege was veel meer waard.`,
      lost: (me: string) =>
        `Onze Elo verwachtte dat ${me} zou verliezen, dus de nederlaag kostte minder.`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: 'Een gelijkspel telt nauwelijks.',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: 'Een finish telt zwaarder dan een krappe beslissing.',
      comeback: (winner: string) =>
        `${winner} stond zonder de slotfase achter op de statistieken, dus het telde als een comeback, en die is minder waard.`,
      clearFinish: (winner: string) =>
        `${winner} stond voor op de statistieken en pakte de finish, het soort zege dat het zwaarst telt.`,
      closeFinish: (winner: string) =>
        `${winner} pakte de finish in een gevecht dat op de statistieken krap was, dus het telde minder dan een eenzijdige finish.`,
      oneSidedDecision:
        'Het was een eenzijdige beslissing, en die telt bijna zo zwaar als een finish.',
      decision: 'Een beslissing telt minder zwaar dan een eenzijdige finish.',
      splitDecision: 'De juryleden waren verdeeld, en een verdeelde beslissing telt maar weinig.',
      closeDecision: 'De scorekaarten waren krap, en een krappe beslissing telt minder zwaar.',
    },

    /**
     * A clear win also put the winner ahead of the loser in our ranking. `decision`: it was a unanimous
     * decision, otherwise a finish. `won`: `me` is the one who moved ahead.
     */
    passed: (o: { decision: boolean; me: string; them: string; won: boolean }) =>
      `${o.decision ? 'De juryleden waren unaniem' : 'De zege was duidelijk'}, dus ${o.me} ${o.won ? `kwam ook boven ${o.them} te staan` : `zakte ook onder ${o.them}`}.`,
    newToRanking: (me: string) =>
      `${me} was nieuw op onze ranglijst, en vroege gevechten verschuiven het getal meer.`,
    /** The number moved against the result of the fight. */
    otherResults:
      'Het getal reageert ook op andere resultaten van die avond, en deze keer wogen die zwaarder dan het gevecht zelf.',
  },

  /** Headlines the home page and a fighter's page write from the data. No full stop unless it has two sentences. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner: string, loser: string) => `${winner} is ${loser} net voorbijgegaan`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name: string, gain: number) => `${name} kreeg er ${points(gain)} bij`,
    /** Next to a leader's Elo of today. */
    atBest: 'Op het hoogtepunt van de carrière',
    belowBest: (below: number) => `${points(below)} onder het hoogtepunt van de carrière`,
    /**
     * Our AI judge saw another winner. `votes` of the `cards` official cards had `winner` (0 when the cards
     * we have don't say); `ours` is who our AI judge had.
     */
    disagreement: (o: { votes: number; cards: number; winner: string; ours: string }) => {
      const judges =
        o.votes === 0
          ? 'De juryleden zagen'
          : o.votes === o.cards && o.cards === 3
            ? 'Alle drie de juryleden zagen'
            : `${(o.votes <= 3 && COUNT[o.votes]) || o.votes} ${plural('nl', o.votes, { one: 'jurylid zag', other: 'juryleden zagen' })}`;
      return `${judges} ${o.winner} winnen. Ons AI-jurylid zag ${o.ours} winnen.`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (rounds: readonly number[]) =>
      `Het zag de rondes ${list(rounds.map(String))} anders dan de meeste juryleden.`,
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
      `Ronde ${o.round} maakte het verschil. ${o.story} Ons AI-jurylid gaf de ronde aan ${o.name} en was ${o.barely ? 'maar ' : ''}${o.sure}% zeker.`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. `day` is "Oct 24, 2026". */
    career: {
      atPeak: (active: boolean): string =>
        active
          ? 'Op het hoogste punt van de carrière'
          : 'Vertrokken op het hoogste punt van de carrière',
      belowPeak: (below: number, day: string) => `${points(below)} onder de piek van ${day}`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak: number, day: string) => `De piek: ${peak}, op ${day}`,
    },
  },

  /** Who was our No. 1 of a division, year by year. "It" in the title notes is the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "3 jaar op rij, 2018 tot 2020", "1 jaar, 2021". */
    reign: (o: { years: number; from: number; to: number }) =>
      o.years === 1 ? `1 jaar, ${o.from}` : `${o.years} jaar op rij, ${o.from} tot ${o.to}`,
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "the champion". */
    title: {
      none: 'Nog geen titelgevecht in de divisie.',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name: string) => `${name} had het gewonnen.`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o: {
        differed: number;
        years: number;
        who: readonly { name: string; years: readonly number[] }[];
      }) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when =
          o.differed === o.years ? 'elk jaar' : `in ${o.differed} van de ${o.years} jaar`;
        return `Iemand anders had het gewonnen, ${when}: ${who}.`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year: number) =>
        `Dezelfde vechter had het gewonnen vanaf ${year}. Daarvoor was er geen titelgevecht.`,
      /** `years` of the spell, one or more. */
      same: (years: number): string =>
        years === 1
          ? 'Dezelfde vechter had het gewonnen.'
          : 'Dezelfde vechter had het gewonnen, elk jaar.',
    },
    /**
     * The opening line of a division's page: how many fighters had an era (three years in a row or more as
     * our No. 1), then the No. 1 of the latest year and the Elo points over our No. 2 (null with no No. 2).
     */
    summary: (o: { eras: number; latest: { name: string; lead: number | null } | null }) => {
      const held =
        o.eras === 0
          ? 'Nog niemand was drie jaar op rij onze nr. 1.'
          : `${o.eras === 1 ? 'Eén vechter was' : `${COUNT[o.eras] ?? o.eras} vechters waren`} drie jaar op rij of langer onze nr. 1.`;
      if (!o.latest) return held;
      const ahead = o.latest.lead === null ? '' : `, ${points(o.latest.lead)} voor op onze nr. 2`;
      return `${held} De laatste nr. 1 is ${o.latest.name}${ahead}.`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3 (1 no contest)". `record` is "12–3" or "36–19–1". */
    recordWithNoContests: (record: string, noContests: number) =>
      `${record} (${count(noContests, 'no contest', 'no contests')})`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: 'Alles',
      title: 'Titelgevechten',
      finishes: 'Finishes',
      losses: 'Nederlagen',
    },
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day: string) => `Laatste Elo voor het afscheid, na het gevecht op ${day}`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day: string) => `Onze Elo na het laatste gevecht dat meetelde, op ${day}`,
      /**
       * An active fighter. `afterLast`: the Elo right after the last fight, when today's is another (results
       * of past opponents keep moving it), else null. `unranked`: under three UFC fights.
       */
      active: (o: { through: string; afterLast: number | null; unranked: boolean }) =>
        [
          `Onze Elo, gevechten tot en met ${o.through}.`,
          o.afterLast !== null && `Direct na het laatste gevecht was die ${o.afterLast}.`,
          o.unranked && 'Nog niet op de ranglijst: daarvoor zijn drie UFC-gevechten nodig.',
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
        'Mannen en vrouwen treffen elkaar nooit in de UFC, dus onze Elo kan ze niet vergelijken.',
      unrated:
        'Onze Elo heeft van beiden een meegeteld gevecht nodig, dus er is geen kans om te tonen.',
      weights:
        'Ze vechten in verschillende gewichten, en onze Elo weet niets van lengte of gewicht.',
      inactive: (name: string) =>
        `${name} is niet actief in de UFC, dus dit gebruikt de Elo na het laatste gevecht dat meetelde.`,
      newcomer: (name: string) =>
        `${name} is nieuw op onze ranglijst, dus het getal kan nog flink bewegen.`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a: string, b: string) => `${a} en ${b}, naast elkaar`,
      tooClose: 'Onze Elo kan ze niet uit elkaar houden',
      clearFavorite: (name: string) => `${name} is de duidelijke favoriet`,
      edge: (name: string) => `${name} heeft een streepje voor`,
    },
    sameElo: 'Ze hebben dezelfde Elo, dus elk krijgt een gelijke kans.',
    /**
     * What the chance means. `ahead` has `apart` Elo points more; `share` is the chance of the one ahead,
     * 50 to 100; `coinFlip`: the two chances are almost the same.
     */
    chance: (o: { ahead: string; apart: number; share: number; coinFlip: boolean }) =>
      [
        `${o.ahead} staat ${o.apart} ${plural('nl', o.apart, { one: 'Elo-punt', other: 'Elo-punten' })} voor.`,
        `Van 100 gevechten tussen vechters met zo’n verschil verwacht onze Elo dat degene die voorstaat er ongeveer ${o.share} wint.`,
        ...(o.coinFlip ? ['Dat is bijna kop of munt.'] : []),
      ].join(' '),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: 'Niet op de ranglijst',
      notRankedLabel: 'in de eigen top 15 van de UFC',
      champion: 'Kampioen',
      /** A place from 1 to 15. */
      place: (rank: number) => `Nr. ${rank}`,
      /**
       * Where the value holds. `division` only when it isn't the fighter's division by our count; `others`
       * are the other divisions the UFC ranks the fighter in (rank 0 is the champion).
       */
      label: (o: {
        division: string | null;
        others: readonly { rank: number; division: string }[];
      }) =>
        [
          `${o.division ? `${inDivision(o.division)}, ` : ''}op de eigen ranglijst van de UFC`,
          ...o.others.map((other) => `${place(other.rank)} ${inDivision(other.division)}`),
        ].join(', '),
    },
    /** The same place where the row already says "UFC": "Kampioen", "Nr. 2", "Nr. 1 in het halfzwaargewicht". */
    officialPlace: (o: { rank: number; division: string | null }) =>
      `${o.rank === 0 ? 'Kampioen' : `Nr. ${o.rank}`}${o.division ? ` ${inDivision(o.division)}` : ''}`,
    /** In one line: "UFC-kampioen", "UFC nr. 2", "UFC nr. 1 in het halfzwaargewicht". Rank 0 is the champion. */
    officialLine: (o: { rank: number; division: string | null }) =>
      `${o.rank === 0 ? 'UFC-kampioen' : `UFC ${place(o.rank)}`}${o.division ? ` ${inDivision(o.division)}` : ''}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name, move) => `${name} (${MOVES[move] ?? move})`,
    /** How long a stay lasted. */
    years: {
      span: (from: number, to: number) => `${from} tot ${to}`,
      /** Still there. */
      since: (year: number) => `Sinds ${year}`,
      /** We know when it started, not if it goes on. */
      joined: (year: number) => `Kwam erbij in ${year}`,
      until: (year: number) => `Tot ${year}`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year: number) => `Daar in ${year}`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: 'Volume',
      defense: 'Verdediging',
      accuracy: 'Precisie',
      takedowns: 'Takedowns',
      control: 'Controle',
      age: 'Leeftijd',
      reach: 'Reikwijdte',
    },
    /** An average with one decimal, with the Dutch comma: "5,2". */
    rate: (value: number) => value.toFixed(1).replace('.', ','),
    /** 0 to 1 as a whole percentage: "45%". */
    share: (value: number) => `${Math.round(100 * value)}%`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a: string, b: string) => `${a} vs. ${b}`,
    /** The distance in age, always four or more. */
    years: (years: number) => `${years} jaar`,
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches: number) => `${inches} inch`,
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. The
     * numbers come written with `rate` or `share`.
     */
    volume: (one: string, n: string, two: string, m: string) =>
      `${one} plaatst ${n} significante treffers per minuut, ${two} ${m}.`,
    defense: (one: string, n: string, two: string, m: string) =>
      `${one} incasseert ${n} significante treffers per minuut, ${two} ${m}.`,
    accuracy: (one: string, n: string, two: string, m: string) =>
      `Bij ${one} is ${n} van de significante slagen raak, bij ${two} ${m}.`,
    takedowns: (one: string, n: string, two: string, m: string) =>
      `${one} voltooit ${n} takedowns per 15 minuten, ${two} ${m}.`,
    control: (one: string, n: string, two: string, m: string) =>
      `${one} heeft ${n} van een gevecht de controle, ${two} ${m}.`,
    /** Years of birth, as "1990". */
    born: (a: string, yearA: string, b: string, yearB: string) =>
      `${a} is geboren in ${yearA}, ${b} in ${yearB}.`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer: string, inches: number, shorter: string, otherInches: number) =>
      `${longer} heeft een reikwijdte van ${inches}″, ${shorter} ${otherInches}″.`,
  },
};
