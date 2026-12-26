import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: 'Petarung: rekor, statistik, dan semua pertarungan',
    description:
      'Cari petarung mana pun yang pernah bertarung di UFC: rekor profesional, statistik, dan tiap pertarungan ronde demi ronde.',
  },
  title: 'Petarung',
  intro:
    'Semua yang pernah bertarung di UFC, di Contender Series, atau di Road to UFC. Buka sebuah nama untuk melihat rekor, angka-angka, dan tiap pertarungannya.',
  search: 'Nama petarung',
  submit: 'Cari',
  /** The name of the row of letters, for screen readers. */
  letters: 'Huruf pertama nama depan',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total: number, name: string | null, letter: string | null) =>
    `${total.toLocaleString('id-ID')} petarung${name ? ` untuk “${name}”` : ''}${letter ? ` berawalan ${letter.toUpperCase()}` : ''}`,
  none: 'Tidak ada yang cocok. Periksa ejaannya, atau coba nama belakangnya saja.',
  /** The links to the page before and the page after. */
  previous: 'Sebelumnya',
  next: 'Berikutnya',
};
