import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: 'Vom Striking bis zum Grappling',
  description:
    'Ein Elo für jeden UFC-Kämpfer, ein KI-Punktrichter für jede Runde und die Kampfsport-News, auf die es ankommt.',
  skipToContent: 'Zum Inhalt springen',
  header: {
    sections: 'Bereiche',
    rankings: 'Ranglisten',
    fighters: 'Kämpfer',
    compare: 'Vergleich',
    aiJudge: 'KI-Punktrichter',
    news: 'News',
    records: 'Rekorde',
    eras: 'Ären',
    findFighter: 'Kämpfer suchen',
  },
  footer: {
    theme: 'Design',
    explore: 'Entdecken',
    follow: 'Folgen',
    rss: 'RSS-Feed',
    links: {
      rankings: 'Elo-Ranglisten',
      leagues: 'Ranglisten von PFL, KSW, Oktagon und Rizin',
      elo: 'So funktioniert unser Elo',
      countries: 'Ranglisten nach Land',
      teams: 'Ranglisten nach Team',
      records: 'Beste Werte und größte Überraschungen',
      numbers: 'Wie Kämpfe enden, und unser Elo im Test',
      eras: 'Wer welche Gewichtsklasse beherrscht hat',
      fighters: 'Alle Kämpfer',
      compare: 'Zwei Kämpfer vergleichen',
      fights: 'Kämpfe, Runde für Runde',
      judge: 'So funktioniert unser KI-Punktrichter',
      judges: 'Die UFC-Punktrichter in Zahlen',
      closest: 'Die engsten Kämpfe, die je gewertet wurden',
      timeMachine: 'Die Rangliste an jedem beliebigen Tag',
      path: 'Ein Weg zwischen zwei Kämpfern',
      daily: 'Kämpfer des Tages',
      news: 'News und Analysen',
    },
  },
  notFound: {
    title: 'Abgeklopft',
    text: 'Diese Seite gibt es nicht, oder der Artikel wurde entfernt.',
    home: 'Zurück zur Startseite',
  },
};
