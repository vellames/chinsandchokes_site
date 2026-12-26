import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'De foto’s achter de tekeningen van vechters op Chins & Chokes, met de maker en de licentie die we van elke foto hebben.',
  },
  title: 'Beeldcredits',
  intro:
    'De portretten van vechters op deze site zijn tekeningen, geen foto’s. We maken ze met AI op basis van foto’s, veranderen de kleding en de achtergrond en laten petten en brillen weg. De fotografen en de vechters zijn niet aan deze site verbonden en bevelen haar niet aan. Deze pagina toont elke foto waarvan we een bronvermelding hebben.',
  shareAlike:
    'Heeft de foto een Share Alike-licentie (CC BY-SA), dan delen we onze tekening onder diezelfde licentie.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: 'Foto: <source></source>',
};
