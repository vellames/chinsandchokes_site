import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'Zwei UFC-Kämpfer vergleichen',
    description:
      'Wähl zwei beliebige Kämpfer: wen unser Elo vorn sieht, die Zahlen nebeneinander und die gemeinsamen Gegner.',
  },
  title: 'Zwei Kämpfer vergleichen',
  intro:
    'Sieh nach, wen unser Elo vorn sieht, vergleich die Zahlen nebeneinander und schau, wie es gegen gemeinsame Gegner lief.',
  same: 'Das ist zweimal derselbe Kämpfer. Wähl für eine Seite jemand anderen.',
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name) => `Welcher „${name}“?`,
  none: (name) =>
    `Zu „${name}“ passt kein Kämpfer. Prüf die Schreibweise oder versuch es nur mit dem Nachnamen.`,
  /** Under a list of choices that was cut. */
  notListed: 'Nicht in der Liste? Gib den vollen Namen ein.',
  topTwo: 'Unsere Nr.\u00a01 gegen unsere Nr.\u00a02',
  versus: (a, b) => `${a} vs. ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a, b, favored) =>
        `${a} vs. ${b}: ${favored ? 'wen unser Elo vorn sieht' : 'im direkten Vergleich'}`,
      description: (a, b) =>
        `${a} und ${b} im direkten Vergleich: Elo, Bilanz, Reichweite, Treffer, Takedowns und die gemeinsamen Gegner.`,
    },
    /** The text that goes with a shared link. */
    share: (a, b, favored) =>
      `${a} vs. ${b}${favored ? ': Wer gewinnt?' : ', im direkten Vergleich'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'Auf dieser Seite',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'Die Daten im Vergleich',
      /** Also the title of the section when they met once. */
      meetings: 'Sie standen sich schon gegenüber',
      shared: 'Gemeinsame Gegner',
      latest: 'Letzte Kämpfe',
      careers: 'Elo über die Jahre',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times) => `Sie standen sich schon ${times}-mal gegenüber`,
    eventDay: (event, day) => `${event}, ${day}`,
    gaps: {
      title: 'Wo sie sich am stärksten unterscheiden',
      text: 'Die größten Abstände zwischen den beiden, aus den Zahlen unten.',
    },
    shared: {
      title: (opponents) =>
        opponents === 1 ? 'Ein gemeinsamer Gegner' : `${opponents} gemeinsame Gegner`,
      /** A column header: the opponent both fought. */
      against: 'Gegen',
    },
    careers: {
      title: 'Zwei Karrieren in unserem Elo',
      text: 'Unser Elo direkt nach jedem Kampf.',
      /** The name of the chart, for screen readers. */
      chart: (a, b) => `Elo von ${a} und ${b} nach jedem Kampf`,
    },
    chanceNote:
      'Die Chance stammt allein aus unserem Elo: wer wen besiegt hat, und wie. Es weiß nichts über Stile, Verletzungen, Alter oder kurzfristige Zusagen. In einem Test mit Kämpfen seit 2021 gewannen Favoriten, denen wir 60\u00a0% bis 70\u00a0% gaben, in 66\u00a0% der Fälle. Das ist keine Wettempfehlung.',
  },
};
