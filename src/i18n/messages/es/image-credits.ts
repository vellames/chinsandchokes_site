import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'Las fotos detrás de los dibujos de peleadores en Chins & Chokes, con el autor y la licencia que tenemos de cada una.',
  },
  title: 'Créditos de imágenes',
  intro:
    'Los retratos de peleadores en este sitio son dibujos, no fotos. Los hacemos con IA a partir de fotos, cambiamos la ropa y el fondo, y dejamos fuera gorras y lentes. Los fotógrafos y los peleadores no nos respaldan. Esta página reúne todas las fotos de las que tenemos el crédito.',
  shareAlike:
    'Cuando la foto tiene una licencia Share Alike (CC BY-SA), nuestro dibujo se comparte con esa misma licencia.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: 'Foto: <source></source>',
};
