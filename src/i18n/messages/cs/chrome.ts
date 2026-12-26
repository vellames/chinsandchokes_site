import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: 'Od postoje až po zem',
  description:
    'Elo pro každého bojovníka UFC, AI rozhodčí pro každé kolo a zprávy ze světa MMA, na kterých záleží.',
  skipToContent: 'Přeskočit na obsah',
  header: {
    sections: 'Sekce',
    rankings: 'Žebříčky',
    fighters: 'Bojovníci',
    compare: 'Srovnání',
    aiJudge: 'AI rozhodčí',
    news: 'Zprávy',
    records: 'Rekordy',
    eras: 'Éry',
    findFighter: 'Najít bojovníka',
  },
  footer: {
    theme: 'Vzhled',
    explore: 'Prozkoumat',
    follow: 'Sledujte nás',
    rss: 'RSS kanál',
    links: {
      rankings: 'Žebříčky Elo',
      leagues: 'Žebříčky PFL, KSW, Oktagon a Rizin',
      elo: 'Jak funguje naše Elo',
      countries: 'Žebříčky podle zemí',
      teams: 'Žebříčky podle týmů',
      records: 'Nejlepší čísla a největší překvapení',
      numbers: 'Jak končí zápasy a jak obstálo naše Elo',
      eras: 'Kdo vládl které divizi',
      fighters: 'Všichni bojovníci',
      compare: 'Srovnat dva bojovníky',
      fights: 'Zápasy kolo po kole',
      judge: 'Jak funguje náš AI rozhodčí',
      judges: 'Rozhodčí UFC v číslech',
      closest: 'Nejtěsnější bodované zápasy historie',
      timeMachine: 'Žebříček v kterýkoli den',
      path: 'Cesta mezi dvěma bojovníky',
      daily: 'Bojovník dne',
      news: 'Zprávy a rozbory',
    },
  },
  notFound: {
    title: 'Odklepáno',
    text: 'Tahle stránka neexistuje, nebo byl článek stažen.',
    home: 'Zpět na úvodní stranu',
  },
};
