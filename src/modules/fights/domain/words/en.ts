import type { CareerView } from '../career';
import type { FightMethod } from '../fight';
import type { TeamThen } from '../gym';

/**
 * The words of the fights domain, in English. The domain works out WHICH sentence applies and with which
 * numbers; this table says HOW it reads. A translation is a file next to this one (`pt.ts`, `ja.ts`...)
 * with the same shape (`Words`), written by looking at this file alone.
 *
 * Conventions:
 * - An entry is a string, or a function that returns a whole sentence or label from the values it gets.
 *   Reorder, merge or split clauses freely: nothing outside glues entries into a sentence, except
 *   `text.sentences`, which puts finished sentences one after the other.
 * - Plurals, articles, possessives, capitals and lists are decided here, per language. `@/core/format`
 *   has `plural(locale, n, forms)` for languages with more than two forms.
 * - Numbers arrive raw. They are small counts, years and Elo points, written without a thousands mark
 *   ("1850", never "1,850"). `gap.rate` and `gap.share` are the only decimals and percentages.
 * - `name`, `winner`, `me`... are fighter names, already short ("Strickland") or full as the page needs.
 *   Names of people, events and gyms are never translated. Days arrive as text, already in the language.
 * - Keep "Elo", "UFC", "KO/TKO" and "No. 1" style places recognizable. "Our AI judge" and "our Elo" are ours:
 *   always with "our". Scores use an en dash ("48–47").
 *
 * Tone: a friend who knows the sport explaining it to a new fan. Short, plain sentences. Only what the
 * numbers say: no guesses about damage, no "robbery", never who WILL win and never betting advice. The last
 * winner of a title fight is never called "the champion" (the data has no vacated or stripped belts).
 */

/** A fight somebody won. */
export type WinMethod = Exclude<FightMethod, 'draw' | 'no_contest'>;
type Decision = Extract<WinMethod, `decision_${string}`>;

/** What our AI judge had when a fight was stopped. */
export type CardAtFinish =
  /** It scored no round. */
  | { readonly kind: 'none' }
  | { readonly kind: 'even' }
  /** `untilThen`: the fighter it had ahead is the one who lost. `rounds`: how many it had scored. */
  | {
      readonly kind: 'ahead';
      readonly name: string;
      readonly untilThen: boolean;
      readonly rounds: number;
    };

/** What a fighter did in a round besides striking. A zero or a null is left out of the sentence. */
export interface RoundActions {
  readonly knockdowns: number;
  readonly takedowns: { readonly landed: number; readonly attempted: number } | null;
  /** Time in control as "1:30". */
  readonly control: string | null;
  readonly submissions: number;
}

const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const points = (n: number) => count(n, 'point');
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "1", "1 and 2", "1, 2 and 3". */
const list = (items: readonly string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'unanimous decision',
  decision_split: 'split decision',
  decision_majority: 'majority decision',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'submission',
  dq: 'disqualification',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]} in round ${round}`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  `The judges disagreed on ${rounds.length === 1 ? 'round' : 'rounds'} ${list(rounds.map(String))}.`;

const place = (rank: number) => (rank === 0 ? 'champion' : `No. ${rank}`);

const COUNT: Readonly<Record<number, string>> = {
  1: 'One',
  2: 'Two',
  3: 'Three',
  4: 'Four',
  5: 'Five',
  6: 'Six',
};

export const en = {
  text: {
    /** Items of one sentence in a row: "1 and 3", "Ana, Bia and Cris". */
    list,
    /** Finished sentences, one after the other (no space between them in Japanese or Chinese). */
    sentences: (parts: readonly string[]) => parts.join(' '),
  },

  /** How a fighter stands, by the name the data gives it. */
  stance: {
    Orthodox: 'Orthodox',
    Southpaw: 'Southpaw',
    Switch: 'Switch',
    'Open Stance': 'Open Stance',
    Sideways: 'Sideways',
  },

  /** Weight classes and ranking lists, by the name the data gives them. */
  division: {
    Flyweight: 'Flyweight',
    Bantamweight: 'Bantamweight',
    Featherweight: 'Featherweight',
    Lightweight: 'Lightweight',
    Welterweight: 'Welterweight',
    Middleweight: 'Middleweight',
    'Light Heavyweight': 'Light Heavyweight',
    Heavyweight: 'Heavyweight',
    "Women's Strawweight": "Women's Strawweight",
    "Women's Flyweight": "Women's Flyweight",
    "Women's Bantamweight": "Women's Bantamweight",
    "Women's Featherweight": "Women's Featherweight",
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": "Men's pound for pound",
    "Women's pound for pound": "Women's pound for pound",
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: 'Catchweight',
    'Catch Weight': 'Catch Weight',
    /** The early UFC: no weight limit. */
    'Open Weight': 'Open Weight',
    'Super Heavyweight': 'Super Heavyweight',
  },

  story: {
    /** Inside a sentence or after a name: "split decision". */
    decision: (method: Decision) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence: "split decision", "KO/TKO in round 5". */
    ending,
    /** The same as the first words of a line: "Split decision", "KO/TKO in round 5". */
    endingAlone: (method: WinMethod, round: number) => capital(ending(method, round)),
    /** One line for a list of fights: "Strickland, split decision", "Van, KO/TKO in round 5". */
    result: (winner: string, method: WinMethod, round: number) =>
      `${winner}, ${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: 'Draw',
    noContest: 'No contest',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name: string, score: number, otherScore: number) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead: "Even, 28–28". */
    aiEven: (a: number, b: number) => `Even, ${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a: string, b: string) => `${a} vs. ${b}`,

    /** The title of a fight's page. `a` and `b` in the order of the bout; `winner` and `loser` when it matters. */
    headline: {
      noContest: (a: string, b: string) => `${a} vs. ${b} ended with no winner`,
      draw: (a: string, b: string) => `${a} vs. ${b} ended in a draw`,
      dq: (winner: string, loser: string) => `${winner} beat ${loser} by disqualification`,
      koTko: (winner: string, loser: string, round: number) =>
        `${winner} stopped ${loser} in round ${round}`,
      submission: (winner: string, loser: string, round: number) =>
        `${winner} submitted ${loser} in round ${round}`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a: string, b: string) => `${a} vs. ${b} came down to one round`,
      split: (a: string, b: string) => `${a} vs. ${b} split the judges`,
      majority: (winner: string, loser: string) => `${winner} edged ${loser} on two of three cards`,
      unanimous: (winner: string, loser: string) => `${winner} beat ${loser} on all three cards`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round: number) =>
        `The fight was stopped in round ${round} and officially doesn't count for either fighter.`,
      /**
       * A fight that was stopped. `detail` is how, as the data says it ("Punches", "Rear Naked Choke"; not
       * translated) or null; `time` is the clock of the last round, "4:32".
       */
      finish: (o: { detail: string | null; time: string; round: number; card: CardAtFinish }) => {
        const when = `${o.detail ? `${o.detail}, ` : ''}${o.time} of round ${o.round}.`;
        if (o.card.kind === 'none') return when;
        if (o.card.kind === 'even') return `${when} Our AI judge had it even until then.`;
        return `${when} Our AI judge had ${o.card.name} ahead ${o.card.untilThen ? 'until then ' : ''}after ${count(o.card.rounds, 'round')}.`;
      },
      noScores:
        'There are no round scores on record for this fight, so we show the result and the stats.',
      unconfirmed: "We couldn't confirm the judges' round scores, so we only show the result.",
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round: number, title: boolean) =>
        `The judges agreed on every round but one. Round ${round} split them, ${title ? 'and it decided the title' : 'and it decided the fight'}.`,
      agreed: 'The three judges agreed on who won every round.',
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: 'Ended before a full round',
      notScored: 'Not scored by our AI judge',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round: number) => `Round ${round}: the finish`,
      /** Every judge gave it to `name`. */
      won: (round: number, name: string) => `Round ${round}: ${name}`,
      split: (round: number) => `Round ${round}: the judges split`,
      /** Nobody scored it. */
      plain: (round: number) => `Round ${round}`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round: number, name: string) => `Round ${round}: ${name} on our card`,
      even: (round: number) => `Round ${round}: even`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: 'Neither fighter landed a significant strike.',
      sameStrikes: (landed: number) => `Both landed ${count(landed, 'significant strike')}.`,
      /** `name` landed more. */
      moreStrikes: (name: string, landed: number, otherLanded: number) =>
        `${name} landed ${count(landed, 'significant strike')} to ${otherLanded}.`,
      /** At least one of the four is there. */
      actions: (name: string, did: RoundActions) => {
        const parts = [
          did.knockdowns > 0 && `scored ${count(did.knockdowns, 'knockdown')}`,
          did.takedowns &&
            `landed ${did.takedowns.landed} of ${count(did.takedowns.attempted, 'takedown')}`,
          did.control && `held control for ${did.control}`,
          did.submissions > 0 && `tried ${count(did.submissions, 'submission')}`,
        ].filter((part) => typeof part === 'string');
        return `${name} ${list(parts)}.`;
      },
      deduction: (taken: number, name: string) => `The referee took ${points(taken)} from ${name}.`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges: number, name: string) =>
        `${judges === 3 ? 'All three' : `All ${judges}`} judges gave it to ${name}.`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides: readonly { name: string; votes: number }[], even: number) =>
        `Judges: ${[...sides.map((s) => `${s.votes} for ${s.name}`), ...(even > 0 ? [`${even} even`] : [])].join(', ')}.`,
    },

    /** What moved our AI judge in a round, as the model names it. Lower case: it goes in a list. */
    factors: {
      'head strikes': 'head strikes',
      'body strikes': 'body strikes',
      'leg strikes': 'leg strikes',
      knockdowns: 'knockdowns',
      takedowns: 'takedowns',
      'control time': 'control time',
      'submissions and reversals': 'submissions and reversals',
      'non-significant strikes': 'non-significant strikes',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        'Clean shots to the head are the easiest thing for a judge to see. Count those before you count total punches.',
      'body strikes':
        'Body shots get less noise from the crowd, but they score as effective striking too.',
      'leg strikes':
        'Leg kicks score most when they change how the other fighter moves. Watch the stance, not just the kick.',
      knockdowns:
        'A knockdown is the clearest sign of damage in a round. Judges weigh damage before activity.',
      takedowns:
        'A takedown scores for what it leads to. After it lands, ask what the fighter on top did with the position.',
      'control time':
        'Holding someone down matters most when it leads to strikes or submission threats. Judges look at that first.',
      'submissions and reversals':
        'A submission try counts when it puts the other fighter in real danger, even if they escape.',
      'non-significant strikes':
        'Small shots in the clinch and on the ground add up when nothing bigger happens in the round.',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: "Our AI judge didn't score this fight. It needs complete stats and five-minute rounds under today's rules.",
      /** A decision with no official round scores. */
      unconfirmed: "We couldn't confirm the official round scores, so only our card is here.",
      /** A stopped fight: the official cards were never published. */
      notPublic: 'There is no public official card for this fight, so only ours is here.',
      disagreed: judgesDisagreed,
      agreed: 'The judges agreed on who won every round.',
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o: { points: number; name: string; round: number; included: boolean }) =>
        `The referee took ${o.points === 1 ? 'a point' : `${o.points} points`} from ${o.name} in round ${o.round}${o.included ? ', and every card here includes it' : ''}.`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was: our Elo had `me` as the favorite, as the underdog, or neither. */
    draw: {
      favorite: (me: string) => `Our Elo expected ${me} to win, so a draw costs a little.`,
      underdog: (me: string) => `Our Elo expected ${me} to lose, so a draw helps a little.`,
      even: 'Our Elo had this as an even fight, so a draw changes little.',
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me: string) => `Our Elo expected ${me} to win, so the win was worth less.`,
      lost: (me: string) => `Our Elo expected ${me} to win, so the loss cost more.`,
    },
    favorite: {
      won: (me: string) => `${me} was the favorite by our Elo, so the win was worth a bit less.`,
      lost: (me: string) => `${me} was the favorite by our Elo, so the loss cost a bit more.`,
    },
    even: 'Our Elo had this as an even fight.',
    underdog: {
      won: (me: string) => `${me} was the underdog by our Elo, so the win was worth more.`,
      lost: (me: string) => `${me} was the underdog by our Elo, so the loss cost a bit less.`,
    },
    clearUnderdog: {
      won: (me: string) => `Our Elo expected ${me} to lose, so the win was worth a lot more.`,
      lost: (me: string) => `Our Elo expected ${me} to lose, so the loss cost less.`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: 'A draw barely counts.',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: 'A finish counts more than a close decision.',
      comeback: (winner: string) =>
        `${winner} was behind on the stats without the finishing sequence, so it counted as a comeback, which is worth less.`,
      clearFinish: (winner: string) =>
        `${winner} was ahead on the stats and got the finish, the kind of win that counts the most.`,
      closeFinish: (winner: string) =>
        `${winner} got the finish in a fight that was close on the stats, so it counted less than a one-sided one.`,
      oneSidedDecision: 'It was a one-sided decision, which counts almost as much as a finish.',
      decision: 'A decision counts less than a one-sided finish.',
      splitDecision: 'The judges were split, and a split decision counts for little.',
      closeDecision: 'The scorecards were close, and a close decision counts less.',
    },

    /**
     * A clear win also put the winner ahead of the loser in our ranking. `decision`: it was a unanimous
     * decision, otherwise a finish. `won`: `me` is the one who moved ahead.
     */
    passed: (o: { decision: boolean; me: string; them: string; won: boolean }) =>
      `${o.decision ? 'The judges were unanimous, so' : 'The win was clear, so'} ${o.me} also ${o.won ? 'moved ahead of' : 'dropped behind'} ${o.them}.`,
    newToRanking: (me: string) =>
      `${me} was new to our ranking, and early fights move the number more.`,
    /** The number moved against the result of the fight. */
    otherResults:
      'The number also reacts to other results from that night, and this time they outweighed the fight itself.',
  },

  /** Headlines the home page and a fighter's page write from the data. No full stop unless it has two sentences. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner: string, loser: string) => `${winner} just passed ${loser}`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name: string, gain: number) => `${name} gained ${points(gain)}`,
    /** Next to a leader's Elo of today. */
    atBest: 'At the career best',
    belowBest: (below: number) => `${points(below)} below the career best`,
    /**
     * Our AI judge saw another winner. `votes` of the `cards` official cards had `winner` (0 when the cards
     * we have don't say); `ours` is who our AI judge had.
     */
    disagreement: (o: { votes: number; cards: number; winner: string; ours: string }) => {
      const judges =
        o.votes === 0
          ? 'The judges'
          : o.votes === o.cards && o.cards === 3
            ? 'All three judges'
            : `${(o.votes <= 3 && COUNT[o.votes]) || o.votes} ${o.votes === 1 ? 'judge' : 'judges'}`;
      return `${judges} had ${o.winner}. Our AI judge had ${o.ours}.`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (rounds: readonly number[]) =>
      `It saw rounds ${list(rounds.map(String))} differently from most of the judges.`,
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
      `Round ${o.round} made the difference. ${o.story} Our AI judge gave it to ${o.name} and was ${o.barely ? 'only ' : ''}${o.sure}% sure.`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. `day` is "Oct 24, 2026". */
    career: {
      atPeak: (active: boolean): string =>
        active ? 'At the highest point of the career' : 'Left at the highest point of the career',
      belowPeak: (below: number, day: string) => `${points(below)} below the peak of ${day}`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak: number, day: string) => `The peak: ${peak}, on ${day}`,
    },
  },

  /** Who was our No. 1 of a division, year by year. "It" in the title notes is the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "3 years in a row, 2018 to 2020", "1 year, 2021". */
    reign: (o: { years: number; from: number; to: number }) =>
      o.years === 1 ? `1 year, ${o.from}` : `${o.years} years in a row, ${o.from} to ${o.to}`,
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "the champion". */
    title: {
      none: 'No title fight in the division yet.',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name: string) => `${name} had won it.`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o: {
        differed: number;
        years: number;
        who: readonly { name: string; years: readonly number[] }[];
      }) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when = o.differed === o.years ? 'every year' : `in ${o.differed} of ${o.years} years`;
        return `Someone else had won it ${when}: ${who}.`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year: number) =>
        `The same fighter had won it from ${year}. No title fight before that.`,
      /** `years` of the spell, one or more. */
      same: (years: number): string =>
        years === 1 ? 'The same fighter had won it.' : 'The same fighter had won it, every year.',
    },
    /**
     * The opening line of a division's page: how many fighters had an era (three years in a row or more as
     * our No. 1), then the No. 1 of the latest year and the Elo points over our No. 2 (null with no No. 2).
     */
    summary: (o: { eras: number; latest: { name: string; lead: number | null } | null }) => {
      const held =
        o.eras === 0
          ? 'Nobody has been our No. 1 for three years in a row yet.'
          : `${o.eras === 1 ? 'One fighter was' : `${COUNT[o.eras] ?? o.eras} fighters were`} our No. 1 for three years in a row or more.`;
      if (!o.latest) return held;
      const ahead = o.latest.lead === null ? '' : `, ${points(o.latest.lead)} ahead of our No. 2`;
      return `${held} The latest No. 1 is ${o.latest.name}${ahead}.`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3 (1 no contest)". `record` is "12–3" or "36–19–1". */
    recordWithNoContests: (record: string, noContests: number) =>
      `${record} (${count(noContests, 'no contest')})`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: 'All',
      title: 'Title fights',
      finishes: 'Finishes',
      losses: 'Losses',
    } satisfies Record<CareerView, string>,
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day: string) => `Final Elo before retiring, after the fight on ${day}`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day: string) => `Our Elo after the last fight that counted, on ${day}`,
      /**
       * An active fighter. `afterLast`: the Elo right after the last fight, when today's is another (results
       * of past opponents keep moving it), else null. `unranked`: under three UFC fights.
       */
      active: (o: { through: string; afterLast: number | null; unranked: boolean }) =>
        [
          `Our Elo, fights through ${o.through}.`,
          o.afterLast !== null && `It was ${o.afterLast} right after the last fight.`,
          o.unranked && 'Not ranked yet: that takes three UFC fights.',
        ]
          .filter(Boolean)
          .join(' '),
    },
  },

  /** Two fighters side by side. Say who our Elo favors, never who will win. */
  matchup: {
    /** What the reader should know before trusting the chance. */
    caveats: {
      menAndWomen: "Men and women never meet in the UFC, so our Elo can't compare them.",
      unrated: 'Our Elo needs a rated fight from both, so there is no chance to show.',
      weights: 'They fight at different weights, and our Elo knows nothing about size.',
      inactive: (name: string) =>
        `${name} isn't active in the UFC, so this uses the Elo after the last fight that counted.`,
      newcomer: (name: string) =>
        `${name} is new to our ranking, so the number can still move a lot.`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a: string, b: string) => `${a} and ${b}, side by side`,
      tooClose: "Our Elo can't split them",
      clearFavorite: (name: string) => `${name} is the clear favorite`,
      edge: (name: string) => `${name} has the edge`,
    },
    sameElo: 'They have the same Elo, so each gets an even chance.',
    /**
     * What the chance means. `ahead` has `apart` Elo points more; `share` is the chance of the one ahead,
     * 50 to 100; `coinFlip`: the two chances are almost the same.
     */
    chance: (o: { ahead: string; apart: number; share: number; coinFlip: boolean }) =>
      [
        `${o.ahead} is ${o.apart} Elo ${o.apart === 1 ? 'point' : 'points'} ahead.`,
        `Out of 100 fights between fighters this far apart, our Elo expects the one ahead to win about ${o.share}.`,
        ...(o.coinFlip ? ['That is close to a coin flip.'] : []),
      ].join(' '),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: 'Not ranked',
      notRankedLabel: "in the UFC's own top 15",
      champion: 'Champion',
      /** A place from 1 to 15. */
      place: (rank: number) => `No. ${rank}`,
      /**
       * Where the value holds. `division` only when it isn't the fighter's division by our count; `others`
       * are the other divisions the UFC ranks the fighter in (rank 0 is the champion).
       */
      label: (o: {
        division: string | null;
        others: readonly { rank: number; division: string }[];
      }) =>
        [
          `${o.division ? `at ${o.division}, ` : ''}in the UFC's own ranking`,
          ...o.others.map((other) => `${place(other.rank)} at ${other.division}`),
        ].join(', '),
    },
    /** The same place where the row already says "UFC": "Champion", "No. 2", "No. 1 at Light Heavyweight". */
    officialPlace: (o: { rank: number; division: string | null }) =>
      `${o.rank === 0 ? 'Champion' : `No. ${o.rank}`}${o.division ? ` at ${o.division}` : ''}`,
    /** In one line: "UFC champion", "UFC No. 2", "UFC No. 1 at Light Heavyweight". Rank 0 is the champion. */
    officialLine: (o: { rank: number; division: string | null }) =>
      `UFC ${place(o.rank)}${o.division ? ` at ${o.division}` : ''}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name: string, move: NonNullable<TeamThen['move']>) => `${name} (${move} that year)`,
    /** How long a stay lasted. */
    years: {
      span: (from: number, to: number) => `${from} to ${to}`,
      /** Still there. */
      since: (year: number) => `Since ${year}`,
      /** We know when it started, not if it goes on. */
      joined: (year: number) => `Joined in ${year}`,
      until: (year: number) => `Until ${year}`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year: number) => `There in ${year}`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: 'Volume',
      defense: 'Defense',
      accuracy: 'Accuracy',
      takedowns: 'Takedowns',
      control: 'Control',
      age: 'Age',
      reach: 'Reach',
    },
    /** An average with one decimal: "5.2". */
    rate: (value: number) => value.toFixed(1),
    /** 0 to 1 as a whole percentage: "45%". */
    share: (value: number) => `${Math.round(100 * value)}%`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a: string, b: string) => `${a} vs. ${b}`,
    /** The distance in age, always four or more. */
    years: (years: number) => `${years} years`,
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches: number) => `${inches} inches`,
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. The
     * numbers come written with `rate` or `share`.
     */
    volume: (one: string, n: string, two: string, m: string) =>
      `${one} lands ${n} significant strikes a minute, ${two} ${m}.`,
    defense: (one: string, n: string, two: string, m: string) =>
      `${one} takes ${n} significant strikes a minute, ${two} ${m}.`,
    accuracy: (one: string, n: string, two: string, m: string) =>
      `${one} lands ${n} of the significant strikes thrown, ${two} ${m}.`,
    takedowns: (one: string, n: string, two: string, m: string) =>
      `${one} lands ${n} takedowns per 15 minutes, ${two} ${m}.`,
    control: (one: string, n: string, two: string, m: string) =>
      `${one} spends ${n} of a fight in control, ${two} ${m}.`,
    /** Years of birth, as "1990". */
    born: (a: string, yearA: string, b: string, yearB: string) =>
      `${a} was born in ${yearA}, ${b} in ${yearB}.`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer: string, inches: number, shorter: string, otherInches: number) =>
      `${longer} has a ${inches}″ reach, ${shorter} ${otherInches}″.`,
  },
};
