import { formatNumber } from '@/core/format';
import type { Messages } from '..';

const number = (value: number) => formatNumber(value, 'de');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'Wer ist außerhalb der UFC vorn? Ranglisten von PFL, KSW, Oktagon und Rizin',
    description:
      'Unsere eigenen Ranglisten für PFL, KSW, Oktagon und Rizin, Gewichtsklasse für Gewichtsklasse, allein aus Ergebnissen.',
  },
  empty: {
    title: 'Die Ranglisten sind unterwegs',
    text: 'Die ersten Listen kommen bald.',
  },
  /** The way back to the UFC rankings. */
  ufc: 'UFC-Ranglisten',
  title: 'Jenseits der UFC',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day) =>
    `Wer liegt bei PFL, KSW, Oktagon und Rizin vorn? Dasselbe Elo wie in unseren UFC-Ranglisten, allein aus Ergebnissen. Kämpfe bis ${day}.`,
  /** The label of the links to each promotion. */
  promotions: 'Veranstalter',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent, fights, since) =>
    `Seit ${since} gewann der Kämpfer, den unser Elo vorn sah, ${percent}\u00a0% von ${number(fights)} Kämpfen.`,
  /** The title of the list of leaders. */
  leaders: (name) => `Die Nr.\u00a01 jeder Gewichtsklasse: ${name}`,
  seeAll: (name) => `Ranglisten ansehen: ${name}`,
  how: {
    title: 'Wer hineinkommt',
    who: 'Ein Kämpfer braucht zwei Kämpfe beim Veranstalter, den letzten in den vergangenen 18 Monaten, und keinen späteren Kampf anderswo, von dem wir wissen. Eine Gewichtsklasse braucht fünf solche Kämpfer.',
    missing:
      'Wir haben die Zahlen an früheren Kämpfen getestet, jeweils nur mit dem, was davor passiert war. Wer gerade aufgehört oder den Veranstalter gewechselt hat, kann noch auf einer Liste stehen.',
    link: 'So funktioniert unser Elo',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name) => `${name}: Ranglisten nach Elo`,
    metaDescription: (name, divisions) =>
      `${name}: die Besten in ${divisions} Gewichtsklassen, nach unserem Elo, allein aus Ergebnissen und mit der Spanne jeder Zahl.`,
    all: 'Alle Veranstalter',
    title: (name) => `${name}: Ranglisten`,
    intro: (name, day) =>
      `Die Top 10 jeder Gewichtsklasse nach unserem Elo. Es zählt jeder Profikampf, den wir kennen, nicht nur die bei diesem Veranstalter (${name}). Kämpfe bis ${day}.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points) =>
      `Die Zahl unter jedem Elo ist seine Spanne. In zwei von drei Fällen sollte das wahre Niveau darin liegen. Hier sind es meist etwa ±${points}, Nachbarn auf einer Liste liegen also oft zu eng beieinander, um sie zu trennen.`,
    note: 'Die Bilanz zählt nur Kämpfe bei diesem Veranstalter. Die Seite von jemandem, der in der UFC gekämpft hat, zeigt das Elo nach dem letzten UFC-Kampf, die Zahl kann also abweichen.',
  },
  table: {
    fighter: 'Kämpfer',
    elo: 'Unser Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record, day) => `${record} hier, letzter Kampf ${day}`,
  },
};
