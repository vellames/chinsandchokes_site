import { formatNumber } from '@/core/format';
import type { Messages } from '..';

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name) => `Wer kämpft wie ${name}?`,
    description: (name, other) =>
      `Von allen, die wir verglichen haben, ist ${other} am nächsten an ${name} dran: Zeit am Boden, Kontrolle, Treffer und Takedowns nebeneinander.`,
  },
  kicker: (name) => `Wer kämpft wie ${name}?`,
  title: {
    star: (name) => `Unter den Stars am nächsten dran: ${name}`,
    /** When nobody with an Elo of 2200 can be compared. */
    anyone: (name) => `Am nächsten dran: ${name}`,
  },
  /** Two lines of a small block: this one, then "99.3%". */
  closerThan: 'Näher dran als',
  /** `share` is written out ("99.3%"). */
  men: (other, name, share) =>
    `Der Stil von ${other} ist näher an dem von ${name} als der von ${share} der Männer, die wir verglichen haben.`,
  women: (other, name, share) =>
    `Der Stil von ${other} ist näher an dem von ${name} als der von ${share} der Frauen, die wir verglichen haben.`,
  notQuality: 'Es geht darum, wie sie kämpfen, nicht darum, wie gut sie sind.',
  percent: (share) => `${typeof share === 'number' ? formatNumber(share, 'de') : share}\u00a0%`,
  habits: {
    title: 'Sieben Gewohnheiten im Vergleich',
    intro: 'Jede Linie reicht vom niedrigsten Wert aller Verglichenen bis zum höchsten.',
    biggest: 'Der größte Unterschied',
    /** Read aloud in place of the line. */
    both: (a, one, b, other) => `${a}: ${one}. ${b}: ${other}.`,
  },
  habit: {
    ground: 'Zeit am Boden',
    control: 'Zeit in Kontrolle',
    taken: 'Kassierte Treffer',
    takedowns: 'Takedown-Versuche',
    submissions: 'Submission-Versuche',
    head: 'Anteil der Treffer zum Kopf',
    landed: 'Gelandete Treffer',
  },
  list: {
    stars: 'Wer danach am nächsten dran ist',
    everyone: 'Wer von allen am nächsten dran ist',
    /** The two lists. */
    label: 'Mit wem verglichen wird',
    elo: (elo) => `Elo von ${elo} oder mehr`,
    all: 'Alle',
    none: 'Sonst niemand mit einem so hohen Elo zum Vergleichen. Versuch die Liste mit allen.',
  },
  /** Under a name in the list: what sets that fighter apart the most. */
  more: {
    distance: 'Mehr Zeit in der Distanz',
    clinch: 'Mehr Zeit im Clinch',
    ground: 'Mehr Zeit am Boden',
    head: 'Größerer Anteil der Treffer zum Kopf',
    body: 'Größerer Anteil der Treffer zum Körper',
    leg: 'Größerer Anteil der Treffer auf die Beine',
    control: 'Mehr Zeit in Kontrolle',
    controlled: 'Mehr Zeit unter Kontrolle',
    landed: 'Landet mehr Treffer',
    taken: 'Kassiert mehr Treffer',
    takedowns: 'Mehr Takedown-Versuche',
    submissions: 'Mehr Submission-Versuche',
    knockdowns: 'Mehr Knockdowns',
  },
  less: {
    distance: 'Weniger Zeit in der Distanz',
    clinch: 'Weniger Zeit im Clinch',
    ground: 'Weniger Zeit am Boden',
    head: 'Kleinerer Anteil der Treffer zum Kopf',
    body: 'Kleinerer Anteil der Treffer zum Körper',
    leg: 'Kleinerer Anteil der Treffer auf die Beine',
    control: 'Weniger Zeit in Kontrolle',
    controlled: 'Weniger Zeit unter Kontrolle',
    landed: 'Landet weniger Treffer',
    taken: 'Kassiert weniger Treffer',
    takedowns: 'Weniger Takedown-Versuche',
    submissions: 'Weniger Submission-Versuche',
    knockdowns: 'Weniger Knockdowns',
  },
  about: {
    title: (name) => `Und was ist mit ${name}?`,
    text: (name, share) =>
      `Näher dran als ${share}. Hier ist der Unterschied bei ${name} am größten:`,
  },
  note: 'Aus den Runden der Kämpfe auf dieser Seite, deren Positionen gemessen wurden, für alle mit sechs Kämpfen und 40 Minuten oder mehr. Treffer, Takedowns und Submissions gelten pro 15 Minuten.',
};
