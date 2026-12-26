import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'UFC-Rekorde nach Elo: beste Werte und größte Überraschungen',
    description:
      'Das höchste Elo, das ein UFC-Kämpfer je erreicht hat, und die Siege, mit denen unser Elo am wenigsten gerechnet hat.',
  },
  title: 'Rekorde nach Elo',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'Die besten Werte, die ein UFC-Kämpfer je erreicht hat, und die Siege, mit denen unser Elo am wenigsten gerechnet hat. <link>So funktioniert unser Elo</link>',
  empty: 'Die Rekorde erscheinen hier nach der ersten Aktualisierung der Wertungen.',
  upsets: {
    title: 'Die größten Überraschungen',
    text: 'Die Chance ist die, die unser Elo dem Sieger direkt vor dem Kampf gab. Beide hatten mindestens drei gewertete Abende hinter sich.',
    beat: (winner, loser) => `${winner} besiegte ${loser}`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how, event, day) => `${how}. ${event}, ${day}`,
    percent: (value) => `${value}\u00a0%`,
    /** Under the percentage. Must stay short. */
    chance: 'Chance',
  },
  peaks: {
    title: 'Die höchsten Elo-Werte aller Zeiten',
    text: 'Der beste Wert jedes Kämpfers direkt nach einem Kampf, nur mit dem, was bis zu dem Abend passiert war.',
    after: (event, day) => `Nach ${event}, ${day}`,
  },
  years: {
    title: 'Das beste Elo jedes Jahres',
    text: 'Unter allen, die in dem Jahr gekämpft haben: die höchste Zahl nach dem letzten Kampf des Jahres.',
  },
};
