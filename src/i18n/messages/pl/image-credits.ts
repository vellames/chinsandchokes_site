import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'Zdjęcia, z których powstały rysunki zawodników w Chins & Chokes, z autorem i licencją, jakie mamy dla każdego.',
  },
  title: 'Autorzy zdjęć',
  intro:
    'Portrety zawodników w tym serwisie to rysunki, nie zdjęcia. Tworzymy je przy pomocy AI na podstawie zdjęć, zmieniamy strój i tło, pomijamy czapki i okulary. Fotografowie i zawodnicy nie firmują naszego serwisu. Ta strona wymienia każde zdjęcie, którego autora znamy.',
  shareAlike:
    'Gdy zdjęcie ma licencję Share Alike (CC BY-SA), nasz rysunek udostępniamy na tej samej licencji.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: 'Zdjęcie: <source></source>',
};
