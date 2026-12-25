import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: 'Du striking au grappling',
  description:
    "Un Elo pour chaque combattant de l'UFC, un juge IA pour chaque round, et l'actu des combats qui compte.",
  skipToContent: 'Aller au contenu',
  header: {
    sections: 'Rubriques',
    rankings: 'Classements',
    fighters: 'Combattants',
    compare: 'Comparer',
    aiJudge: 'Juge IA',
    news: 'Actus',
    records: 'Records',
    eras: 'Ères',
    findFighter: 'Trouver un combattant',
  },
  footer: {
    theme: 'Thème',
    explore: 'Explorer',
    follow: 'Nous suivre',
    rss: 'Flux RSS',
    links: {
      rankings: 'Classements Elo',
      leagues: 'Classements PFL, KSW, Oktagon et Rizin',
      elo: 'Comment marche notre Elo',
      countries: 'Classement par pays',
      teams: 'Classement par équipe',
      records: 'Meilleurs chiffres et plus grosses surprises',
      numbers: 'Comment finissent les combats, et notre Elo vérifié',
      eras: 'Qui a régné sur chaque catégorie',
      fighters: 'Tous les combattants',
      compare: 'Comparer deux combattants',
      fights: 'Les combats, round par round',
      judge: 'Comment marche notre juge IA',
      judges: "Les juges de l'UFC en chiffres",
      closest: 'Les combats les plus serrés',
      timeMachine: "Le classement à n'importe quel jour",
      path: 'Le chemin entre deux combattants',
      daily: 'Le combattant du jour',
      news: 'Actus et analyses',
    },
  },
  notFound: {
    title: 'Ça a tapé',
    text: "Cette page n'existe pas, ou l'article a été retiré.",
    home: "Retour à l'accueil",
  },
};
