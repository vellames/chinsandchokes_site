import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'Les photos derrière les dessins de combattants sur Chins & Chokes, avec l’auteur et la licence dont nous disposons pour chacune.',
  },
  title: 'Crédits des images',
  intro:
    'Les portraits des combattants sur ce site sont des dessins, pas des photos. Nous les réalisons avec une IA à partir de photos, nous changeons les vêtements et le fond, et nous retirons casquettes, chapeaux et lunettes. Ni les photographes ni les combattants ne nous cautionnent. Cette page liste toutes les photos dont nous avons le crédit.',
  shareAlike:
    'Quand la photo a une licence Share Alike (CC BY-SA), notre dessin est partagé sous cette même licence.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: 'Photo\u00a0: <source></source>',
};
