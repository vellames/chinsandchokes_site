import { plural } from '@/core/format';
import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('sv');
const fights = (n: number) => `${count(n)} ${plural('sv', n, { one: 'match', other: 'matcher' })}`;

/** "a", "a och b", "a, b och c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} och ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: 'UFC:s domare i siffror: vem som håller med vem',
    description:
      'Hur ofta varje officiell UFC-domare ger en rond till samma fighter som de andra domarna, och som vår AI-domare.',
  },
  title: 'UFC:s domare i siffror',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    'Hur ofta varje officiell domare ger en rond till samma fighter som domarna bredvid, och som vår AI-domare. <link>Så funkar vår AI-domare</link>',
  empty: 'Domarna dyker upp här efter den första importen av matcher med domarkort.',
  field: {
    title: 'Alla domare tillsammans',
    text: (rounds, scored, judges) =>
      `Från ${count(rounds)} ronder i ${count(scored)} matcher som gick till domarkorten, dömda av ${count(judges)} domare. Vår AI-domare har lärt sig av de flesta av de här ronderna, så dess siffra här ligger lite högt: det rättvisa testet finns på dess egen sida.`,
    /** Each one ends a sentence that starts with a percentage: "86.4% of the time, ...". */
    facts: {
      peers: 'av gångerna ger två officiella domare en rond till samma fighter',
      ai: 'av gångerna ger vår AI-domare den till samma fighter som en officiell domare',
      alone: 'av gångerna är en domare ensam mot de två andra',
    },
  },
  table: {
    title: 'Domare för domare',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough) =>
      `Domarna med ${enough} matcher eller fler, de flitigaste först. Det här är ingen ranking av vem som dömer bäst: att hålla med de andra är inte samma sak som att ha rätt, och domare som får fler jämna matcher är oftare oense. En eller två procentenheters skillnad är brus.`,
    /** Column headers. */
    columns: {
      judge: 'Domare',
      peers: 'Samma som andra domare',
      ai: 'Samma som vår AI-domare',
      alone: 'Ensam',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored, from, to) => `${fights(scored)}, ${from === to ? from : `${from} till ${to}`}`,
    more: (judges, enough) =>
      `${count(judges)} domare till har dömt färre än ${enough} matcher. Med så få styr slumpen siffrorna, så de står utanför tabellen.`,
  },
  judge: {
    metaTitle: (name) => `${name}: UFC-domare i siffror`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name, scored, peers, ai) =>
      `${name} har dömt ${scored} ${plural('sv', scored, { one: 'UFC-match', other: 'UFC-matcher' })}. Samma rondvinnare som en annan officiell domare ${peers} av gångerna, och som vår AI-domare ${ai}.`,
    all: 'Alla domare',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored, rounds, from, to) =>
      `Officiell domare i ${count(scored)} ${plural('sv', scored, { one: 'UFC-match', other: 'UFC-matcher' })} som gick till domarkorten, ${count(rounds)} ronder sammanlagt, ${from === to ? `under ${from}` : `från ${from} till ${to}`}.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name) => `Siffrorna för ${name}`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: 'av gångerna samma rondvinnare som en annan officiell domare',
      ai: 'av gångerna samma rondvinnare som vår AI-domare',
      alone: 'av gångerna ensam mot de två andra domarna',
    },
    /** The same percentage for every judge together. */
    allJudges: (share) => `Alla domare: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'Med så få matcher styr slumpen de här siffrorna: en enda rond flyttar dem flera procentenheter. <link>Så funkar vår AI-domare</link>',
      enough:
        'Att hålla med de andra är inte samma sak som att ha rätt, och en domare som får fler jämna matcher är oftare oense. <link>Så funkar vår AI-domare</link>',
    },
    split: {
      title: 'När korten gick isär',
      none: 'Inget delat domslut eller majoritetsdomslut bland korten vi har från den här domaren.',
      text: 'Delade domslut och majoritetsdomslut, där de tre korten inte hade samma vinnare.',
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (scored, had) =>
        `${fights(scored)}. Hade ${list(
          [
            had.winner > 0 && `vinnaren före i ${had.winner}`,
            had.loser > 0 && `förloraren före i ${had.loser}`,
            had.draw > 0 && `oavgjort i ${had.draw}`,
          ].filter((part) => part !== false),
        )}.`,
      /** The label of the list, for screen readers. */
      label: 'Kort som gick isär',
      recent: (shown) => `De ${shown} senaste.`,
      beat: (winner, loser) => `${winner} slog ${loser}`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how, event, day) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: { winner: 'Hade vinnaren', loser: 'Hade förloraren', draw: 'Hade oavgjort' },
    },
  },
};
