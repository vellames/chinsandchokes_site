import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: 'Van striking tot grappling',
  description:
    'Een Elo voor elke UFC-vechter, een AI-jurylid voor elke ronde en het vechtnieuws dat ertoe doet.',
  skipToContent: 'Naar de inhoud',
  header: {
    sections: 'Rubrieken',
    rankings: 'Ranglijsten',
    fighters: 'Vechters',
    compare: 'Vergelijken',
    aiJudge: 'AI-jurylid',
    news: 'Nieuws',
    records: 'Records',
    eras: 'Tijdperken',
    findFighter: 'Zoek een vechter',
  },
  footer: {
    theme: 'Thema',
    explore: 'Ontdekken',
    follow: 'Volgen',
    rss: 'RSS-feed',
    links: {
      rankings: 'Elo-ranglijsten',
      leagues: 'Ranglijsten van PFL, KSW, Oktagon en Rizin',
      elo: 'Hoe onze Elo werkt',
      countries: 'Ranglijsten per land',
      teams: 'Ranglijsten per team',
      records: 'Beste cijfers en grootste verrassingen',
      numbers: 'Hoe gevechten eindigen, en onze Elo getoetst',
      eras: 'Wie heerste in elke divisie',
      fighters: 'Alle vechters',
      compare: 'Vergelijk twee vechters',
      fights: 'Gevechten, ronde voor ronde',
      judge: 'Hoe ons AI-jurylid werkt',
      judges: 'UFC-juryleden in cijfers',
      closest: 'De krapste gevechten ooit gejureerd',
      timeMachine: 'De ranglijst op elke dag',
      path: 'Een pad tussen twee vechters',
      daily: 'Vechter van de dag',
      news: 'Nieuws en analyses',
    },
  },
  notFound: {
    title: 'Afgetikt',
    text: 'Deze pagina bestaat niet, of het artikel is offline gehaald.',
    home: 'Terug naar de voorpagina',
  },
};
