import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'La foto detrás de cada dibujo de peleador en Chins & Chokes, con su autor y su licencia.',
  },
  title: 'Créditos de imágenes',
  intro:
    'Los retratos de peleadores en este sitio son dibujos, no fotos. Los hacemos con IA a partir de fotos con licencia abierta, cambiamos la ropa y el fondo, y dejamos fuera gorras y lentes. Los fotógrafos y los peleadores no nos respaldan.',
  shareAlike:
    'Cuando la foto tiene una licencia Share Alike (CC BY-SA), nuestro dibujo se comparte con esa misma licencia.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: 'Foto: <source></source>',
};
