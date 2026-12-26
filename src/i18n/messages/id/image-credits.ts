import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'Foto-foto di balik gambar petarung di Chins & Chokes, dengan pembuat dan lisensi yang kami punya untuk masing-masing.',
  },
  title: 'Kredit gambar',
  intro:
    'Potret petarung di situs ini adalah gambar, bukan foto. Kami membuatnya dengan AI dari foto, mengganti pakaian dan latar belakangnya, serta menghilangkan topi dan kacamata. Para fotografer dan para petarung tidak mendukung atau berafiliasi dengan kami. Halaman ini memuat setiap foto yang kreditnya kami punya.',
  shareAlike:
    'Kalau fotonya berlisensi Share Alike (CC BY-SA), gambar kami dibagikan dengan lisensi yang sama.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: 'Foto: <source></source>',
};
