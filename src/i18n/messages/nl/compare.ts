import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'Vergelijk twee UFC-vechters',
    description:
      'Kies twee vechters: wie volgens onze Elo de favoriet is, de cijfers naast elkaar en de tegenstanders die ze delen.',
  },
  title: 'Vergelijk twee vechters',
  intro:
    'Bekijk wie volgens onze Elo de favoriet is, de cijfers naast elkaar en wat er gebeurde tegen de tegenstanders die ze delen.',
  same: 'Dat is twee keer dezelfde vechter. Kies voor één kant iemand anders.',
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name: string) => `Welke “${name}”?`,
  none: (name: string) =>
    `Geen vechter gevonden voor “${name}”. Controleer de spelling, of probeer alleen de achternaam.`,
  /** Under a list of choices that was cut. */
  notListed: 'Niet in de lijst? Typ de volledige naam.',
  topTwo: 'Onze nr. 1 tegen onze nr. 2',
  versus: (a: string, b: string) => `${a} vs. ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a: string, b: string, favored: boolean) =>
        `${a} vs. ${b}: ${favored ? 'wie volgens onze Elo de favoriet is' : 'naast elkaar'}`,
      description: (a: string, b: string) =>
        `${a} en ${b} naast elkaar: Elo, record, reikwijdte, treffers, takedowns en de tegenstanders die ze delen.`,
    },
    /** The text that goes with a shared link. */
    share: (a: string, b: string, favored: boolean) =>
      `${a} vs. ${b}${favored ? ': wie wint?' : ', naast elkaar'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'Op deze pagina',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'Cijfers op een rij',
      /** Also the title of the section when they met once. */
      meetings: 'Ze troffen elkaar al',
      shared: 'Gedeelde tegenstanders',
      latest: 'Laatste gevechten',
      careers: 'Elo door de jaren',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times: number) => `Ze troffen elkaar al ${times} keer`,
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    gaps: {
      title: 'Waar ze het meest verschillen',
      text: 'De grootste verschillen tussen de twee, uit de cijfers hieronder.',
    },
    shared: {
      title: (opponents: number) =>
        opponents === 1 ? 'Eén gedeelde tegenstander' : `${opponents} gedeelde tegenstanders`,
      /** A column header: the opponent both fought. */
      against: 'Tegen',
    },
    careers: {
      title: 'Twee carrières in onze Elo',
      text: 'Onze Elo direct na elk gevecht.',
      /** The name of the chart, for screen readers. */
      chart: (a: string, b: string) => `Elo van ${a} en ${b} na elk gevecht`,
    },
    chanceNote:
      'De kans komt alleen uit onze Elo: wie van wie won, en hoe. Die weet niets van stijlen, blessures, leeftijd of een gevecht op korte termijn. In een test op gevechten sinds 2021 wonnen favorieten die we 60% tot 70% gaven 66% van de keren. Het is geen wedadvies.',
  },
};
