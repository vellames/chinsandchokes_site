import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: 'Lutadores: cartéis, estatísticas e todas as lutas',
    description:
      'Encontre qualquer lutador que já passou pelo UFC: cartel profissional, estatísticas e cada luta round a round.',
  },
  title: 'Lutadores',
  intro:
    'Todo mundo que já lutou no UFC, no Contender Series ou no Road to UFC. Abra um nome para ver o cartel, os números e cada luta.',
  search: 'Nome do lutador',
  submit: 'Buscar',
  /** The name of the row of letters, for screen readers. */
  letters: 'Primeira letra do primeiro nome',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total: number, name: string | null, letter: string | null) =>
    `${total.toLocaleString('pt-BR')} ${total === 1 ? 'lutador' : 'lutadores'}${name ? ` para “${name}”` : ''}${letter ? ` com a letra ${letter.toUpperCase()}` : ''}`,
  none: 'Não achamos ninguém. Confira a grafia ou tente só o sobrenome.',
  /** The links to the page before and the page after. */
  previous: 'Anterior',
  next: 'Próxima',
};
