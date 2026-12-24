import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: 'Peleadores: récords, estadísticas y todas sus peleas',
    description:
      'Encuentra a cualquier peleador que haya peleado en la UFC: récord profesional, estadísticas y cada pelea round por round.',
  },
  title: 'Peleadores',
  intro:
    'Todos los que han peleado en la UFC, en el Contender Series o en Road to UFC. Abre un nombre para ver el récord, los números y cada pelea.',
  search: 'Nombre del peleador',
  submit: 'Buscar',
  /** The name of the row of letters, for screen readers. */
  letters: 'Primera letra del nombre',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total, name, letter) =>
    `${total.toLocaleString('es')} ${total === 1 ? 'peleador' : 'peleadores'}${name ? ` para “${name}”` : ''}${letter ? ` con la letra ${letter.toUpperCase()}` : ''}`,
  none: 'Nadie coincide. Revisa cómo se escribe, o prueba solo con el apellido.',
  /** The links to the page before and the page after. */
  previous: 'Anterior',
  next: 'Siguiente',
};
