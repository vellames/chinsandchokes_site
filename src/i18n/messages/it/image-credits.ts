import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'Le foto dietro i disegni dei fighter su Chins & Chokes, con l’autore e la licenza che abbiamo per ognuna.',
  },
  title: 'Crediti delle immagini',
  intro:
    'I ritratti dei fighter su questo sito sono disegni, non foto. Li realizziamo con l’IA partendo da foto: cambiamo vestiti e sfondo, e togliamo cappelli e occhiali. Né chi ha scattato le foto né i fighter ci sostengono o ci sponsorizzano. Questa pagina elenca tutte le foto di cui abbiamo i crediti.',
  shareAlike:
    'Quando la foto ha una licenza Share Alike (CC BY-SA), il nostro disegno è condiviso con la stessa licenza.',
  photo: 'Foto: <source></source>',
};
