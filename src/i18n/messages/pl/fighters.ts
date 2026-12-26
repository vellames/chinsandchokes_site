import { formatNumber, plural } from '@/core/format';
import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: 'Zawodnicy: bilanse, statystyki i wszystkie walki',
    description:
      'Znajdź każdego, kto walczył w UFC: bilans zawodowy, statystyki i każda walka runda po rundzie.',
  },
  title: 'Zawodnicy',
  intro:
    'Wszyscy, którzy walczyli w UFC, w Contender Series albo w Road to UFC. Otwórz nazwisko, żeby zobaczyć bilans, liczby i każdą walkę.',
  search: 'Imię lub nazwisko zawodnika',
  submit: 'Szukaj',
  /** The name of the row of letters, for screen readers. */
  letters: 'Pierwsza litera imienia',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total, name, letter) =>
    `${formatNumber(total, 'pl')} ${plural('pl', total, { one: 'zawodnik', few: 'zawodników', many: 'zawodników', other: 'zawodników' })}${name ? ` dla „${name}”` : ''}${letter ? ` na literę ${letter.toUpperCase()}` : ''}`,
  none: 'Nikt nie pasuje. Sprawdź pisownię albo wpisz samo nazwisko.',
  /** The links to the page before and the page after. */
  previous: 'Poprzednia',
  next: 'Następna',
};
