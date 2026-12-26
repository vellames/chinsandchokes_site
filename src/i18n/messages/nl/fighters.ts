import { plural } from '@/core/format';
import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: 'Vechters: records, statistieken en elk gevecht',
    description:
      'Vind elke vechter die in de UFC heeft gevochten: profrecord, statistieken en elk gevecht ronde voor ronde.',
  },
  title: 'Vechters',
  intro:
    'Iedereen die in de UFC, in de Contender Series of op Road to UFC heeft gevochten. Open een naam voor het record, de cijfers en elk gevecht.',
  search: 'Naam van de vechter',
  submit: 'Zoeken',
  /** The name of the row of letters, for screen readers. */
  letters: 'Eerste letter van de voornaam',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total: number, name: string | null, letter: string | null) =>
    `${total.toLocaleString('nl')} ${plural('nl', total, { one: 'vechter', other: 'vechters' })}${name ? ` voor “${name}”` : ''}${letter ? ` met de beginletter ${letter.toUpperCase()}` : ''}`,
  none: 'Niemand gevonden. Controleer de spelling, of probeer alleen de achternaam.',
  /** The links to the page before and the page after. */
  previous: 'Vorige',
  next: 'Volgende',
};
