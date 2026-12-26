import { plural } from '@/core/format';
import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: 'Bojovníci: bilance, statistiky a všechny zápasy',
    description:
      'Najděte kohokoli, kdo zápasil v UFC: profesionální bilance, statistiky a každý zápas kolo po kole.',
  },
  title: 'Bojovníci',
  intro:
    'Všichni, kdo zápasili v UFC, v Contender Series nebo v Road to UFC. Klikněte na jméno a uvidíte bilanci, čísla a každý zápas.',
  search: 'Jméno bojovníka',
  submit: 'Hledat',
  /** The name of the row of letters, for screen readers. */
  letters: 'První písmeno křestního jména',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total, name, letter) =>
    `${total.toLocaleString('cs')} ${plural('cs', total, { one: 'bojovník', few: 'bojovníci', other: 'bojovníků' })}${name ? ` pro „${name}“` : ''}${letter ? ` od písmene ${letter.toUpperCase()}` : ''}`,
  none: 'Nikdo neodpovídá. Zkontrolujte pravopis, nebo zkuste jen příjmení.',
  /** The links to the page before and the page after. */
  previous: 'Předchozí',
  next: 'Další',
};
