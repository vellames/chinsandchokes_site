import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: 'Del striking al grappling',
  description:
    'Un Elo para cada peleador de la UFC, un juez de IA para cada round y las noticias de peleas que importan.',
  skipToContent: 'Saltar al contenido',
  header: {
    sections: 'Secciones',
    rankings: 'Rankings',
    fighters: 'Peleadores',
    compare: 'Comparar',
    aiJudge: 'Juez de IA',
    news: 'Noticias',
    records: 'Récords',
    eras: 'Eras',
    findFighter: 'Buscar peleador',
  },
  footer: {
    theme: 'Tema',
    explore: 'Explorar',
    follow: 'Síguenos',
    rss: 'Feed RSS',
    links: {
      rankings: 'Rankings por Elo',
      leagues: 'Rankings de PFL, KSW, Oktagon y Rizin',
      elo: 'Cómo funciona nuestro Elo',
      countries: 'Rankings por país',
      teams: 'Rankings por equipo',
      records: 'Mejores números y mayores sorpresas',
      numbers: 'Cómo terminan las peleas, y nuestro Elo a prueba',
      eras: 'Quién dominó cada división',
      fighters: 'Todos los peleadores',
      compare: 'Comparar dos peleadores',
      fights: 'Peleas, round por round',
      judge: 'Cómo funciona nuestro juez de IA',
      judges: 'Los jueces de la UFC en números',
      closest: 'Las peleas más cerradas',
      timeMachine: 'El ranking en cualquier día',
      path: 'El camino entre dos peleadores',
      daily: 'El peleador del día',
      news: 'Noticias y análisis',
    },
    /** `<credits>` wraps the words that link to the image credits. */
    legal: (siteName) =>
      `© ${siteName}. Las fotos llevan su crédito en cada página, y los dibujos de los peleadores en <credits>créditos de imágenes</credits>. Datos de peleas: UFCalendar. Sin relación con la UFC: nuestro Elo y nuestro juez de IA no son rankings ni tarjetas oficiales.`,
  },
  notFound: {
    title: 'Rendición',
    text: 'Esta página no existe, o la nota fue retirada.',
    home: 'Volver a la portada',
  },
};
