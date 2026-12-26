import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'UFC-records volgens Elo: beste cijfers en grootste verrassingen',
    description:
      'De hoogste Elo die een UFC-vechter ooit bereikte, en de zeges die onze Elo het minst verwachtte.',
  },
  title: 'Records volgens Elo',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'De beste cijfers die een UFC-vechter ooit bereikte, en de zeges die onze Elo het minst verwachtte. <link>Hoe onze Elo werkt</link>',
  empty: 'De records verschijnen hier na de eerste update van de ratings.',
  upsets: {
    title: 'De grootste verrassingen',
    text: 'De kans is die welke onze Elo de winnaar vlak voor het gevecht gaf. Beiden hadden minstens drie meegetelde avonden gevochten.',
    beat: (winner: string, loser: string) => `${winner} won van ${loser}`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
    percent: (value: number) => `${value}%`,
    /** Under the percentage. Must stay short. */
    chance: 'kans',
  },
  peaks: {
    title: 'De hoogste Elo ooit bereikt',
    text: 'Het beste getal van elke vechter direct na een gevecht, met alleen wat er tot die avond was gebeurd.',
    after: (event: string, day: string) => `Na ${event}, ${day}`,
  },
  years: {
    title: 'De beste Elo van elk jaar',
    text: 'Van iedereen die dat jaar vocht, het hoogste getal na het laatste gevecht van het jaar.',
  },
};
