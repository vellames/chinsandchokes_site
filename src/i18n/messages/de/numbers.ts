import { formatNumber } from '@/core/format';
import type { Messages } from '..';

const count = (n: number) => formatNumber(n, 'de');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: 'Die UFC in Zahlen: wie Kämpfe enden, und unser Elo im Test',
    description:
      'Wie UFC-Kämpfe in jeder Gewichtsklasse und in jedem Jahr enden, und wie oft der Kämpfer, den unser Elo vorn sah, wirklich gewonnen hat.',
  },
  title: 'Die UFC in Zahlen',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights, since) =>
    `Wie Kämpfe enden, und wie oft der Kämpfer, den unser Elo vorn sah, wirklich gewonnen hat.${since ? ` Aus ${count(fights)} Kämpfen seit ${since}.` : ''}`,
  empty: 'Die Zahlen erscheinen hier nach dem ersten Import von Kämpfen.',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part) =>
    `${formatNumber(100 * part, 'de', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}\u00a0%`,
  elo: {
    title: 'Liegt unser Elo richtig?',
    text: 'Vor jedem Kampf gibt unser Elo der höheren Zahl eine Siegchance. Sagt es 60\u00a0%, sollte dieser Kämpfer etwa 6 von 10 Kämpfen gewinnen. So ist es gekommen.',
    /** `share` is a percentage already written out: "64.2%". */
    favored: (share, fights) =>
      `Der Kämpfer, den es vorn sah, gewann ${share} von ${count(fights)} Kämpfen.`,
    /** Column headers. */
    columns: {
      chance: 'Chance, die es gab',
      fights: 'Kämpfe',
      said: 'Es sagte',
      won: 'Favorit gewann',
    },
    /** A range of chances, in percent. */
    band: (from, to) =>
      to === 100 ? `${from}\u00a0% oder mehr` : `${from}\u00a0% bis ${to}\u00a0%`,
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights) =>
      `Nur Kämpfe mit einem Sieger, bei denen beide Kämpfer mehr als ${nights} gewertete Abende hinter sich hatten: Davor sagt eine Zahl wenig. Jede Chance nutzt nur, was bis zu dem Abend passiert war. Bei wenigen Kämpfen in einer Zeile sind ein paar Punkte Unterschied Zufall. Die Zahl sagt, wen unser Elo vorn sieht, nicht, wer gewinnen wird, und sie ist keine Wettempfehlung. <link>So funktioniert unser Elo</link>`,
  },
  divisions: {
    title: 'Wie Kämpfe in jeder Gewichtsklasse enden',
    text: 'Bei den Männern gilt: Je schwerer die Gewichtsklasse, desto mehr Kämpfe enden durch K.\u00a0o. „Punkte“ heißt Punktentscheidung oder Unentschieden. Die wenigen übrigen endeten durch Disqualifikation.',
    /** Column header. */
    name: 'Gewichtsklasse',
  },
  years: {
    title: 'Wie Kämpfe enden, Jahr für Jahr',
    text: 'In den frühen Jahren gab es wenige Kämpfe und anfangs keine Punktrichter, deshalb springen ihre Zahlen hin und her.',
    /** Column header. */
    name: 'Jahr',
  },
};
