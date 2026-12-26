import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'Jämför två UFC-fighters',
    description:
      'Välj två fighters: vem vår Elo håller som favorit, siffrorna sida vid sida och motståndarna de har gemensamt.',
  },
  title: 'Jämför två fighters',
  intro:
    'Se vem vår Elo håller som favorit, siffrorna sida vid sida och hur det gick mot motståndarna de har gemensamt.',
  same: 'Det där är samma fighter två gånger. Välj någon annan på ena sidan.',
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name) => `Vilken ”${name}”?`,
  none: (name) =>
    `Ingen fighter matchar ”${name}”. Kolla stavningen, eller testa med bara efternamnet.`,
  /** Under a list of choices that was cut. */
  notListed: 'Inte med i listan? Skriv hela namnet.',
  topTwo: 'Vår etta mot vår tvåa',
  versus: (a, b) => `${a} vs. ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a, b, favored) =>
        `${a} vs. ${b}: ${favored ? 'vem vår Elo håller som favorit' : 'sida vid sida'}`,
      description: (a, b) =>
        `${a} och ${b} sida vid sida: Elo, facit, räckvidd, slag, nedtagningar och motståndarna de har gemensamt.`,
    },
    /** The text that goes with a shared link. */
    share: (a, b, favored) => `${a} vs. ${b}${favored ? ': vem vinner?' : ', sida vid sida'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'På den här sidan',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'Sida vid sida',
      /** Also the title of the section when they met once. */
      meetings: 'De har redan mötts',
      shared: 'Gemensamma motståndare',
      latest: 'Senaste matcherna',
      careers: 'Elo genom åren',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times) => `De har redan mötts ${times} gånger`,
    eventDay: (event, day) => `${event}, ${day}`,
    gaps: {
      title: 'Där de skiljer sig mest',
      text: 'De största skillnaderna mellan dem, från siffrorna nedan.',
    },
    shared: {
      title: (opponents) =>
        opponents === 1 ? 'En gemensam motståndare' : `${opponents} gemensamma motståndare`,
      /** A column header: the opponent both fought. */
      against: 'Mot',
    },
    careers: {
      title: 'Två karriärer i vår Elo',
      text: 'Vår Elo direkt efter varje match.',
      /** The name of the chart, for screen readers. */
      chart: (a, b) => `Elo för ${a} och ${b} efter varje match`,
    },
    chanceNote:
      'Chansen kommer bara från vår Elo: vem som slog vem, och hur. Den vet ingenting om stilar, skador, ålder eller matcher på kort varsel. I ett test på matcher sedan 2021 vann favoriter som vi gav 60\u00a0% till 70\u00a0% i 66\u00a0% av fallen. Det är inget speltips.',
  },
};
