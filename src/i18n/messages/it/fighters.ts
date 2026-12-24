import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: 'Fighter: record, statistiche e tutti gli incontri',
    description:
      'Trova qualsiasi fighter che abbia combattuto in UFC: record da professionista, statistiche e ogni incontro round per round.',
  },
  title: 'Fighter',
  intro:
    'Chiunque abbia combattuto in UFC, alle Contender Series o a Road to UFC. Apri un nome per il record, i numeri e ogni incontro.',
  search: 'Nome del fighter',
  submit: 'Cerca',
  letters: 'Prima lettera del nome',
  results: (total: number, name: string | null, letter: string | null) =>
    `${total.toLocaleString('it')} fighter${name ? ` per «${name}»` : ''}${letter ? ` con la ${letter.toUpperCase()}` : ''}`,
  none: 'Nessun risultato. Controlla come è scritto, o prova solo con il cognome.',
  previous: 'Precedente',
  next: 'Successiva',
};
