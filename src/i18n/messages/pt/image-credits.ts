import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'A foto por trás de cada desenho de lutador no Chins & Chokes, com o autor e a licença.',
  },
  title: 'Créditos das imagens',
  intro:
    'Os retratos dos lutadores neste site são desenhos, não fotos. Nós os fazemos com IA a partir de fotos com licença aberta, trocamos a roupa e o fundo e deixamos de fora bonés e óculos. Os fotógrafos e os lutadores não endossam o site.',
  shareAlike:
    'Quando a foto tem uma licença Share Alike (CC BY-SA), nosso desenho é compartilhado sob essa mesma licença.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: 'Foto: <source></source>',
};
