import { plural } from '@/core/format';
import type { Messages } from '..';

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name) => `${name}: Bilanz, Statistiken und alle Kämpfe`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name, record, fights) =>
      `${name}${record ? `: Profibilanz ${record}` : ''}. ${fights} ${plural('de', fights, { one: 'Kampf', other: 'Kämpfe' })} Runde für Runde, mit den offiziellen Punktzetteln und unserem KI-Punktrichter.`,
  },
  /** The main button. */
  compare: 'Mit einem anderen Kämpfer vergleichen',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'Elo über die Jahre',
    numbers: 'Statistiken',
    teams: 'Teams',
  },
  /** A chip and the title of its section. */
  everyFight: 'Alle Kämpfe',
  /** A chip and the title of its section. */
  keepExploring: 'Weiterstöbern',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: 'Was jeder Abend in unserem Elo wert war. Öffne „Warum“, um zu sehen, woher die Punkte kamen. „Vor dem nächsten“ zeigt, wie sich die Zahl zwischen den Kämpfen bewegt hat: Gewinnt ein früherer Gegner, zählt der Kampf gegen ihn mehr, verliert er, zählt er weniger.',
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      'Kämpfe bei anderen Veranstaltern stehen auch hier. In unserem Elo zählen sie mit 41\u00a0% des Gewichts eines UFC-Kampfes, und sie tauchen in „Vor dem nächsten“ auf und in der Zahl, mit der ein Neuling ankommt.',
    older: (fights) =>
      `${fights} ${plural('de', fights, { one: 'älteren Kampf', other: 'ältere Kämpfe' })} anzeigen`,
    note: 'Die Punkte und das Elo danach nutzen nur, was bis zu dem Abend passiert war. Ergebnisse vom selben Abend zählen auch, deshalb kostet ein Sieg ab und zu ein paar Punkte. No Contests und Disqualifikationen zählen nicht. Alte Turniere hatten mehrere Kämpfe an einem Abend: Die Veränderung für den ganzen Abend steht beim letzten.',
  },
  stories: (name) => `Artikel über ${name}`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name, rival) => `${name} vs. ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival, rank) =>
        `Wen unser Elo heute vorn sieht. ${rival} ist unsere Nr.\u00a0${rank}.`,
    },
    ranking: {
      title: (division) => `Rangliste: ${division}`,
      note: (fighters) => `Alle ${fighters} Kämpfer, nach unserem Elo.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division) => `Ären: ${division}`,
      note: 'Unsere Nr.\u00a01 am Ende jedes Jahres, neben den Titelkämpfen.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place) => `Nr.\u00a0${place} der höchsten Elo-Werte aller Zeiten`,
      note: 'Sieh dir die besten Werte und die größten Überraschungen an.',
    },
    disagreed: {
      title: 'Wo unser KI-Punktrichter anderer Meinung war',
      note: (decisions) =>
        `${decisions} ${plural('de', decisions, { one: 'Punktentscheidung', other: 'Punktentscheidungen' })} mit einem anderen Sieger.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: 'MMA-Kämpfer',
    height: (inches) => `${inches} in`,
  },
};
