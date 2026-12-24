import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'Фотография, по которой сделан каждый рисунок бойца на Chins & Chokes, её автор и лицензия.',
  },
  title: 'Об изображениях',
  intro:
    'Портреты бойцов на этом сайте — рисунки, а не фотографии. Мы делаем их с помощью ИИ по фотографиям с открытой лицензией, меняем одежду и фон и убираем головные уборы и очки. Фотографы и бойцы не связаны с нами и не поддерживают сайт.',
  shareAlike:
    'Если у фотографии лицензия Share Alike (CC BY-SA), наш рисунок распространяется по той же лицензии.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: 'Фото: <source></source>',
};
