import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: 'Dallo striking al grappling',
  description:
    'Un Elo per ogni fighter UFC, un giudice IA per ogni round e le notizie di MMA che contano.',
  skipToContent: 'Vai al contenuto',
  header: {
    sections: 'Sezioni',
    rankings: 'Ranking',
    fighters: 'Fighter',
    compare: 'Confronta',
    aiJudge: 'Giudice IA',
    news: 'Notizie',
    records: 'Record',
    eras: 'Ere',
    findFighter: 'Cerca un fighter',
  },
  footer: {
    theme: 'Tema',
    explore: 'Esplora',
    follow: 'Seguici',
    rss: 'Feed RSS',
    links: {
      rankings: 'Ranking Elo',
      leagues: 'Ranking di PFL, KSW, Oktagon e Rizin',
      elo: 'Come funziona il nostro Elo',
      countries: 'Ranking per paese',
      teams: 'Ranking per team',
      records: 'I numeri migliori e le sorprese più grandi',
      numbers: 'Come finiscono gli incontri, e il nostro Elo alla prova',
      eras: 'Chi ha dominato ogni categoria',
      fighters: 'Tutti i fighter',
      compare: 'Confronta due fighter',
      fights: 'Incontri, round per round',
      judge: 'Come funziona il nostro giudice IA',
      judges: 'I giudici UFC in numeri',
      closest: 'Gli incontri più tirati',
      timeMachine: 'Il ranking in qualsiasi giorno',
      path: 'La strada tra due fighter',
      daily: 'Il fighter del giorno',
      news: 'Notizie e analisi',
    },
    legal: (siteName: string) =>
      `© ${siteName}. Le foto sono accreditate in ogni pagina, i disegni dei fighter nei <credits>crediti delle immagini</credits>. Dati degli incontri: UFCalendar. Non siamo affiliati alla UFC: il nostro Elo e il nostro giudice IA non sono ranking né cartellini ufficiali.`,
  },
  notFound: {
    title: 'Tap out',
    text: "Questa pagina non esiste, oppure l'articolo è stato rimosso.",
    home: 'Torna alla home',
  },
};
