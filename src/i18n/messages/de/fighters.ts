import { formatNumber } from '@/core/format';
import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: 'Kämpfer: Bilanzen, Statistiken und alle Kämpfe',
    description:
      'Finde jeden Kämpfer, der in der UFC gekämpft hat: Profibilanz, Statistiken und jeden Kampf Runde für Runde.',
  },
  title: 'Kämpfer',
  intro:
    'Alle, die in der UFC, in der Contender Series oder bei Road to UFC gekämpft haben. Öffne einen Namen für die Bilanz, die Zahlen und jeden Kampf.',
  search: 'Name des Kämpfers',
  submit: 'Suchen',
  /** The name of the row of letters, for screen readers. */
  letters: 'Erster Buchstabe des Vornamens',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total, name, letter) =>
    `${formatNumber(total, 'de')} Kämpfer${name ? ` für „${name}“` : ''}${letter ? ` mit dem Anfangsbuchstaben ${letter.toUpperCase()}` : ''}`,
  none: 'Kein Treffer. Prüf die Schreibweise oder versuch es nur mit dem Nachnamen.',
  /** The links to the page before and the page after. */
  previous: 'Zurück',
  next: 'Weiter',
};
