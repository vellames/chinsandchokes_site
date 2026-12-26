import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: 'Från striking till grappling',
  description:
    'En Elo för varje UFC-fighter, en AI-domare för varje rond och de MMA-nyheter som spelar roll.',
  skipToContent: 'Hoppa till innehållet',
  header: {
    sections: 'Avdelningar',
    rankings: 'Rankingar',
    fighters: 'Fighters',
    compare: 'Jämför',
    aiJudge: 'AI-domare',
    news: 'Nyheter',
    records: 'Rekord',
    eras: 'Eror',
    findFighter: 'Hitta en fighter',
  },
  footer: {
    theme: 'Tema',
    explore: 'Utforska',
    follow: 'Följ oss',
    rss: 'RSS-flöde',
    links: {
      rankings: 'Elo-rankingar',
      leagues: 'Rankingar för PFL, KSW, Oktagon och Rizin',
      elo: 'Så funkar vår Elo',
      countries: 'Ranking per land',
      teams: 'Ranking per team',
      records: 'Bästa siffrorna och största skrällarna',
      numbers: 'Hur matcher slutar, och vår Elo granskad',
      eras: 'Vem som styrde varje viktklass',
      fighters: 'Alla fighters',
      compare: 'Jämför två fighters',
      fights: 'Matcher, rond för rond',
      judge: 'Så funkar vår AI-domare',
      judges: 'UFC:s domare i siffror',
      closest: 'De jämnaste matcherna som dömts',
      timeMachine: 'Rankingen vilken dag som helst',
      path: 'En väg mellan två fighters',
      daily: 'Dagens fighter',
      news: 'Nyheter och analyser',
    },
  },
  notFound: {
    title: 'Tappade ut',
    text: 'Den här sidan finns inte, eller så har artikeln tagits bort.',
    home: 'Tillbaka till startsidan',
  },
};
