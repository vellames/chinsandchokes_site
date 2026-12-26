import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'Fotografie, podle kterých vznikly kresby bojovníků na Chins & Chokes, s autorem a licencí, které u každé máme.',
  },
  title: 'Zdroje obrázků',
  intro:
    'Portréty bojovníků na tomto webu jsou kresby, ne fotografie. Vytváříme je pomocí AI podle fotografií, měníme oblečení a pozadí a vynecháváme čepice a brýle. Fotografové ani bojovníci s námi nejsou spojeni a nepropagují nás. Na této stránce je každá fotografie, u které známe autora.',
  shareAlike:
    'Když má fotografie licenci Share Alike (CC BY-SA), sdílíme naši kresbu pod stejnou licencí.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: 'Foto: <source></source>',
};
