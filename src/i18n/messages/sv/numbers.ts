import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('sv');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: 'UFC i siffror: hur matcher slutar, och vår Elo granskad',
    description:
      'Hur UFC-matcher slutar i varje viktklass och varje år, och hur ofta fightern som vår Elo höll som favorit faktiskt vann.',
  },
  title: 'UFC i siffror',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights, since) =>
    `Hur matcher slutar, och hur ofta fightern som vår Elo höll som favorit faktiskt vann.${since ? ` Från ${count(fights)} matcher sedan ${since}.` : ''}`,
  empty: 'Siffrorna dyker upp här efter den första importen av matcher.',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part) => `${(100 * part).toFixed(1).replace('.', ',')}\u00a0%`,
  elo: {
    title: 'Har vår Elo rätt?',
    text: 'Före varje match ger vår Elo den högre siffran en chans att vinna. Om den säger 60\u00a0% borde den fightern vinna ungefär 6 matcher av 10. Så här gick det.',
    /** `share` is a percentage already written out: "64.2%". */
    favored: (share, fights) =>
      `Fightern den höll som favorit vann ${share} av ${count(fights)} matcher.`,
    /** Column headers. */
    columns: {
      chance: 'Chans den gav',
      fights: 'Matcher',
      said: 'Den sa',
      won: 'Favoriten vann',
    },
    /** A range of chances, in percent. */
    band: (from, to) =>
      to === 100 ? `${from}\u00a0% eller mer` : `${from}\u00a0% till ${to}\u00a0%`,
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights) =>
      `Bara matcher med en vinnare där båda fightrarna hade fler än ${nights} rankade kvällar bakom sig: före det säger en siffra inte mycket. Varje chans använder bara det som hade hänt fram till den kvällen. Med få matcher på en rad är några procentenheters skillnad slump. Den säger vem vår Elo håller som favorit, inte vem som kommer att vinna, och den är inget speltips. <link>Så funkar vår Elo</link>`,
  },
  divisions: {
    title: 'Hur matcher slutar i varje viktklass',
    text: 'Bland herrarna gäller att ju tyngre viktklass, desto fler matcher slutar på knockout. Domare betyder ett domslut eller oavgjort. De få som blir över slutade med diskvalificering.',
    /** Column header. */
    name: 'Viktklass',
  },
  years: {
    title: 'Hur matcher slutar, år för år',
    text: 'De första åren hade få matcher och till en början inga domare, så deras siffror hoppar omkring.',
    /** Column header. */
    name: 'År',
  },
};
