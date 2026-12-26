import { formatNumber, plural } from '@/core/format';
import type { Messages } from '..';

const count = (n: number) => formatNumber(n, 'de');
const fights = (n: number) => `${count(n)} ${plural('de', n, { one: 'Kampf', other: 'Kämpfe' })}`;
/** After "bei", "aus" or "von": "1 Kampf", "12 Kämpfen". */
const fightsDative = (n: number) =>
  `${count(n)} ${plural('de', n, { one: 'Kampf', other: 'Kämpfen' })}`;

/** "a", "a und b", "a, b und c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} und ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: 'Die UFC-Punktrichter in Zahlen: wer mit wem übereinstimmt',
    description:
      'Wie oft jeder offizielle UFC-Punktrichter eine Runde demselben Kämpfer gibt wie die anderen Punktrichter und wie unser KI-Punktrichter.',
  },
  title: 'Die UFC-Punktrichter in Zahlen',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    'Wie oft jeder offizielle Punktrichter eine Runde demselben Kämpfer gibt wie die Punktrichter neben ihm und wie unser KI-Punktrichter. <link>So funktioniert unser KI-Punktrichter</link>',
  empty: 'Die Punktrichter erscheinen hier nach dem ersten Import von Kämpfen mit Punktzetteln.',
  field: {
    title: 'Alle Punktrichter zusammen',
    text: (rounds, scored, judgeCount) =>
      `Aus ${count(rounds)} Runden von ${fightsDative(scored)}, die über die Punktzettel entschieden wurden, gewertet von ${count(judgeCount)} Punktrichtern. Unser KI-Punktrichter hat aus den meisten dieser Runden gelernt, seine Zahl fällt hier also ein wenig zu hoch aus: Den fairen Test gibt es auf seiner eigenen Seite.`,
    /** Each one ends a sentence that starts with a percentage: "86.4% of the time, ...". */
    facts: {
      peers: 'der Fälle: Zwei offizielle Punktrichter geben eine Runde demselben Kämpfer',
      ai: 'der Fälle: Unser KI-Punktrichter gibt sie demselben Kämpfer wie ein offizieller Punktrichter',
      alone: 'der Fälle: Ein Punktrichter steht allein gegen die beiden anderen',
    },
  },
  table: {
    title: 'Punktrichter für Punktrichter',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough) =>
      `Die Punktrichter mit ${enough} Kämpfen oder mehr, die mit den meisten Einsätzen zuerst. Das ist keine Rangliste, wer am besten wertet: Mit den anderen übereinzustimmen heißt nicht, recht zu haben, und wer mehr enge Kämpfe bekommt, weicht öfter ab. Ein oder zwei Prozentpunkte Unterschied sind Rauschen.`,
    /** Column headers. */
    columns: {
      judge: 'Punktrichter',
      peers: 'Wie die anderen Punktrichter',
      ai: 'Wie unser KI-Punktrichter',
      alone: 'Allein',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored, from, to) => `${fights(scored)}, ${from === to ? from : `${from} bis ${to}`}`,
    more: (judgeCount, enough) =>
      `${count(judgeCount)} weitere Punktrichter haben weniger als ${enough} Kämpfe gewertet. Bei so wenigen schwanken die Zahlen durch Zufall, deshalb stehen sie nicht in der Tabelle.`,
  },
  judge: {
    metaTitle: (name) => `${name}: UFC-Punktrichter in Zahlen`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name, scored, peers, ai) =>
      `${name}: ${fights(scored)} in der UFC gewertet. Derselbe Rundensieger wie ein anderer offizieller Punktrichter in ${peers} der Fälle, wie unser KI-Punktrichter in ${ai}.`,
    all: 'Alle Punktrichter',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored, rounds, from, to) =>
      `Offizieller Punktrichter bei ${fightsDative(scored)} der UFC, die über die Punktzettel entschieden wurden, insgesamt ${count(rounds)} Runden, ${from === to ? `im Jahr ${from}` : `von ${from} bis ${to}`}.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name) => `Die Zahlen von ${name}`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: 'der Fälle derselbe Rundensieger wie ein anderer offizieller Punktrichter',
      ai: 'der Fälle derselbe Rundensieger wie unser KI-Punktrichter',
      alone: 'der Fälle allein gegen die beiden anderen Punktrichter',
    },
    /** The same percentage for every judge together. */
    allJudges: (share) => `Alle Punktrichter: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'Bei so wenigen Kämpfen schwanken diese Zahlen durch Zufall: Eine einzige Runde verschiebt sie um mehrere Prozentpunkte. <link>So funktioniert unser KI-Punktrichter</link>',
      enough:
        'Mit den anderen übereinzustimmen heißt nicht, recht zu haben, und ein Punktrichter, der mehr enge Kämpfe bekommt, weicht öfter ab. <link>So funktioniert unser KI-Punktrichter</link>',
    },
    split: {
      title: 'Wenn die Punktzettel auseinandergehen',
      none: 'Keine geteilte Entscheidung und keine Mehrheitsentscheidung auf den Punktzetteln, die wir von diesem Punktrichter haben.',
      text: 'Geteilte Entscheidungen und Mehrheitsentscheidungen, bei denen die drei Punktzettel nicht denselben Sieger nannten.',
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (scored, had) =>
        `${fights(scored)}. Auf dem Punktzettel: ${list(
          [
            had.winner > 0 && `der Sieger vorn in ${had.winner}`,
            had.loser > 0 && `der Verlierer vorn in ${had.loser}`,
            had.draw > 0 && `ein Unentschieden in ${had.draw}`,
          ].filter((part) => part !== false),
        )}.`,
      /** The label of the list, for screen readers. */
      label: 'Punktzettel, die auseinandergingen',
      recent: (shown) => `Die ${shown} neuesten.`,
      beat: (winner, loser) => `${winner} besiegte ${loser}`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how, event, day) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: {
        winner: 'Hatte den Sieger vorn',
        loser: 'Hatte den Verlierer vorn',
        draw: 'Hatte ein Unentschieden',
      },
    },
  },
};
