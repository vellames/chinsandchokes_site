import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: 'Dövüşçüler: rekorlar, istatistikler ve bütün dövüşler',
    description:
      "UFC'de dövüşmüş herhangi bir dövüşçüyü bul: profesyonel rekor, istatistikler ve raunt raunt her dövüş.",
  },
  title: 'Dövüşçüler',
  intro:
    "UFC'de, Contender Series'te ya da Road to UFC'de dövüşmüş herkes. Rekor, sayılar ve her dövüş için bir ismi aç.",
  search: 'Dövüşçünün adı',
  submit: 'Ara',
  /** The name of the row of letters, for screen readers. */
  letters: 'Adın ilk harfi',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total: number, name: string | null, letter: string | null) =>
    `${total.toLocaleString('tr')} dövüşçü${name ? ` · “${name}” araması` : ''}${letter ? ` · ${letter.toUpperCase()} ile başlayanlar` : ''}`,
  none: 'Eşleşen kimse yok. Yazımı kontrol et ya da yalnızca soyadını dene.',
  /** The links to the page before and the page after. */
  previous: 'Önceki',
  next: 'Sonraki',
};
