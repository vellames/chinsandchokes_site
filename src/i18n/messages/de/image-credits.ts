import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'Die Fotos hinter den Kämpferzeichnungen auf Chins & Chokes, mit dem Urheber und der Lizenz, die wir zu jedem haben.',
  },
  title: 'Bildnachweise',
  intro:
    'Die Kämpferporträts auf dieser Seite sind Zeichnungen, keine Fotos. Wir erstellen sie mit KI aus Fotos, ändern Kleidung und Hintergrund und lassen Mützen und Brillen weg. Die Fotografen und die Kämpfer stehen in keiner Verbindung zu uns und empfehlen uns nicht. Diese Seite führt jedes Foto auf, zu dem wir einen Nachweis haben.',
  shareAlike:
    'Hat das Foto eine Share-Alike-Lizenz (CC BY-SA), geben wir unsere Zeichnung unter derselben Lizenz weiter.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: 'Foto: <source></source>',
};
