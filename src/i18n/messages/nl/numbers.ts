import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('nl');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: 'De UFC in cijfers: hoe gevechten eindigen, en onze Elo getoetst',
    description:
      'Hoe UFC-gevechten eindigen in elke divisie en elk jaar, en hoe vaak de vechter die volgens onze Elo de favoriet was ook echt won.',
  },
  title: 'De UFC in cijfers',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights: number, since: string | null) =>
    `Hoe gevechten eindigen, en hoe vaak de vechter die volgens onze Elo de favoriet was ook echt won.${since ? ` Uit ${count(fights)} gevechten sinds ${since}.` : ''}`,
  empty: 'De cijfers verschijnen hier na de eerste import van gevechten.',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part: number) => `${(100 * part).toFixed(1).replace('.', ',')}%`,
  elo: {
    title: 'Heeft onze Elo het goed?',
    text: 'Voor elk gevecht geeft onze Elo het hoogste getal een winstkans. Zegt die 60%, dan zou die vechter ongeveer 6 van de 10 gevechten moeten winnen. Dit is wat er gebeurde.',
    /** `share` is a percentage already written out: "64.2%". */
    favored: (share: string, fights: number) =>
      `De vechter die volgens onze Elo de favoriet was, won ${share} van ${count(fights)} gevechten.`,
    /** Column headers. */
    columns: {
      chance: 'Kans die hij gaf',
      fights: 'Gevechten',
      said: 'Hij zei',
      won: 'Favoriet won',
    },
    /** A range of chances, in percent. */
    band: (from: number, to: number) => (to === 100 ? `${from}% of meer` : `${from}% tot ${to}%`),
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights: number) =>
      `Alleen gevechten met een winnaar waarin beide vechters meer dan ${nights} meegetelde avonden achter zich hadden: daarvoor zegt een getal weinig. Elke kans gebruikt alleen wat er tot die avond was gebeurd. Bij weinig gevechten in een rij zijn een paar punten verschil toeval. Het zegt wie volgens onze Elo de favoriet is, niet wie gaat winnen, en het is geen wedadvies. <link>Hoe onze Elo werkt</link>`,
  },
  divisions: {
    title: 'Hoe gevechten eindigen in elke divisie',
    text: 'Bij de mannen geldt: hoe zwaarder de divisie, hoe meer gevechten eindigen met een knock-out. Jury betekent een beslissing of een gelijkspel. De paar die overblijven eindigden met een diskwalificatie.',
    /** Column header. */
    name: 'Divisie',
  },
  years: {
    title: 'Hoe gevechten eindigen, jaar voor jaar',
    text: 'De eerste jaren hadden weinig gevechten en in het begin geen juryleden, dus die cijfers springen alle kanten op.',
    /** Column header. */
    name: 'Jaar',
  },
};
