/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters = {
  meta: {
    title: 'Fighters: records, stats and every fight',
    description:
      'Find any fighter who has fought in the UFC: professional record, stats, and each fight round by round.',
  },
  title: 'Fighters',
  intro:
    'Everyone who has fought in the UFC, on the Contender Series or on Road to UFC. Open a name for the record, the numbers and each fight.',
  search: "Fighter's name",
  submit: 'Search',
  /** The name of the row of letters, for screen readers. */
  letters: 'First letter of the first name',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total: number, name: string | null, letter: string | null) =>
    `${total.toLocaleString('en-US')} ${total === 1 ? 'fighter' : 'fighters'}${name ? ` for “${name}”` : ''}${letter ? ` starting with ${letter.toUpperCase()}` : ''}`,
  none: 'No one matches. Check the spelling, or try only the last name.',
  /** The links to the page before and the page after. */
  previous: 'Previous',
  next: 'Next',
};
