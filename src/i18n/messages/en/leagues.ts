import { formatNumber } from '@/core/format';

const number = (value: number) => formatNumber(value, 'en');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues = {
  meta: {
    title: 'Who is the best outside the UFC? PFL, KSW, Oktagon and Rizin rankings',
    description:
      'Our own rankings for the PFL, KSW, Oktagon and Rizin, division by division, from results only.',
  },
  empty: { title: 'Rankings are on the way', text: 'The first lists land here soon.' },
  /** The way back to the UFC rankings. */
  ufc: 'UFC rankings',
  title: 'Beyond the UFC',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day: string) =>
    `Who is the best in the PFL, KSW, Oktagon and Rizin? The same Elo as in our UFC rankings, from results only. Fights through ${day}.`,
  /** The label of the links to each promotion. */
  promotions: 'Promotions',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent: number, fights: number, since: number) =>
    `Since ${since}, the fighter our Elo favored won ${percent}% of ${number(fights)} fights.`,
  /** The title of the list of leaders. */
  leaders: (name: string) => `No. 1 of each ${name} division`,
  seeAll: (name: string) => `See the ${name} rankings`,
  how: {
    title: 'Who gets in',
    who: 'A fighter needs two fights in the promotion, the last one in the past 18 months, and no later fight elsewhere that we know of. A division needs five of them.',
    missing:
      'We tested the numbers on past fights, using only what had happened before each one. Someone who just retired or changed promotions can still be on a list.',
    link: 'How our Elo works',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name: string) => `${name} rankings by Elo`,
    metaDescription: (name: string, divisions: number) =>
      `The best of the ${name} in ${divisions} divisions, by our Elo: from results only, with the margin of each number.`,
    all: 'All promotions',
    title: (name: string) => `${name} rankings`,
    intro: (name: string, day: string) =>
      `The top 10 of each division by our Elo. It counts every professional fight we know of, not only the ones in the ${name}. Fights through ${day}.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points: number) =>
      `The number under each Elo is its margin. Two times in three, the real level should be inside it. Here it is usually about ±${points}, so neighbors on a list are often too close to call.`,
    note: 'The record counts only fights in this promotion. The page of someone who fought in the UFC shows the Elo after the last UFC fight, so that number can be different.',
  },
  table: {
    fighter: 'Fighter',
    elo: 'Our Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record: string, day: string) => `${record} here, last fight ${day}`,
  },
};
