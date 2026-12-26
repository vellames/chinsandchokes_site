import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: 'Der Weg zum Sieg: von jedem UFC-Kämpfer zu einem anderen',
    description:
      'A besiegte B, B besiegte C: die kürzeste Kette von Siegen zwischen zwei UFC-Kämpfern. Matt Serra kommt in vier Schritten zu Jon Jones.',
  },
  kicker: 'Der Weg zum Sieg',
  /** Before the reader picks anyone. */
  title: 'Wer besiegte jemanden, der jemanden besiegte …',
  intro: 'Wähl zwei Kämpfer. Wir suchen die kürzeste Kette von Siegen von dem einen zum anderen.',
  found: {
    title: (from, to, steps) =>
      steps === 1 ? `${from} besiegte ${to}` : `${from} besiegte ${to}, in ${steps} Schritten`,
    text: (steps, met) =>
      steps === 1
        ? 'Kein Umweg: Das ist wirklich passiert.'
        : `Eine Kette von ${steps} Siegen, einer nach dem anderen.${met ? '' : ' Die beiden haben auf dieser Seite nie gegeneinander gekämpft.'}`,
  },
  none: {
    title: (from, to) => `Kein Weg von ${from} zu ${to}`,
    text: 'Folgt man jedem Sieg und den Siegen aller Besiegten, kommt man trotzdem nie an.',
    reverse: 'Versuch es andersherum',
  },
  form: { from: 'Von', to: 'Zu', submit: 'Weg finden' },
  /** Between two fighters of the chain. */
  beat: 'besiegte',
  where: (event, day) => `${event}, ${day}`,
  more: {
    title: 'Mehr seltsame Wege',
    pair: (from, to) => `${from} zu ${to}`,
    /** `names` is a ready list: "Santos and Martins". */
    through: (names) => `Über ${names}`,
    steps: (steps) => `${steps} ${plural('de', steps, { one: 'Schritt', other: 'Schritte' })}`,
    surprise: 'Überrasch mich',
  },
  note: 'Immer der kürzeste Weg, mit den offiziellen Ergebnissen der Kämpfe auf dieser Seite. Nicht jedes Paar hat einen. Es ist ein Spiel: Es sagt nichts darüber, wer gewinnen würde.',
};
