import { plural } from '@/core/format';
import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: 'Fighters: facit, statistik och alla matcher',
    description:
      'Hitta vilken fighter som helst som har gått match i UFC: proffsfacit, statistik och varje match rond för rond.',
  },
  title: 'Fighters',
  intro:
    'Alla som har gått match i UFC, på Contender Series eller på Road to UFC. Öppna ett namn för facit, siffrorna och varje match.',
  search: 'Fighterns namn',
  submit: 'Sök',
  /** The name of the row of letters, for screen readers. */
  letters: 'Förnamnets första bokstav',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total, name, letter) =>
    `${total.toLocaleString('sv')} ${plural('sv', total, { one: 'fighter', other: 'fighters' })}${name ? ` för ”${name}”` : ''}${letter ? ` som börjar på ${letter.toUpperCase()}` : ''}`,
  none: 'Ingen matchar. Kolla stavningen, eller testa med bara efternamnet.',
  /** The links to the page before and the page after. */
  previous: 'Föregående',
  next: 'Nästa',
};
