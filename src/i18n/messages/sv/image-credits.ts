import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'Fotona bakom teckningarna av fighters på Chins & Chokes, med den upphovsperson och licens vi har för vart och ett.',
  },
  title: 'Bildkällor',
  intro:
    'Porträtten av fighters på den här sajten är teckningar, inte foton. Vi gör dem med AI utifrån foton, byter kläder och bakgrund och tar bort hattar och glasögon. Fotograferna och fightrarna står inte bakom oss. Den här sidan listar alla foton som vi har en källa för.',
  shareAlike:
    'När fotot har en Share Alike-licens (CC BY-SA) delas vår teckning under samma licens.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: 'Foto: <source></source>',
};
