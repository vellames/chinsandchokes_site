import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: 'Od stójki po parter',
  description:
    'Elo każdego zawodnika UFC, sędzia AI dla każdej rundy i wiadomości ze świata walk, które mają znaczenie.',
  skipToContent: 'Przejdź do treści',
  header: {
    sections: 'Działy',
    rankings: 'Rankingi',
    fighters: 'Zawodnicy',
    compare: 'Porównaj',
    aiJudge: 'Sędzia AI',
    news: 'Wiadomości',
    records: 'Rekordy',
    eras: 'Ery',
    findFighter: 'Znajdź zawodnika',
  },
  footer: {
    theme: 'Motyw',
    explore: 'Odkrywaj',
    follow: 'Obserwuj',
    rss: 'Kanał RSS',
    links: {
      rankings: 'Rankingi Elo',
      leagues: 'Rankingi PFL, KSW, Oktagon i Rizin',
      elo: 'Jak działa nasze Elo',
      countries: 'Rankingi według krajów',
      teams: 'Rankingi według klubów',
      records: 'Najlepsze liczby i największe niespodzianki',
      numbers: 'Jak kończą się walki i jak sprawdza się nasze Elo',
      eras: 'Kto rządził w każdej kategorii',
      fighters: 'Wszyscy zawodnicy',
      compare: 'Porównaj dwóch zawodników',
      fights: 'Walki, runda po rundzie',
      judge: 'Jak działa nasz sędzia AI',
      judges: 'Sędziowie UFC w liczbach',
      closest: 'Najbardziej wyrównane walki w historii punktowania',
      timeMachine: 'Ranking z dowolnego dnia',
      path: 'Ścieżka między dwoma zawodnikami',
      daily: 'Zawodnik dnia',
      news: 'Wiadomości i analizy',
    },
  },
  notFound: {
    title: 'Odklepane',
    text: 'Ta strona nie istnieje albo artykuł został usunięty.',
    home: 'Wróć na stronę główną',
  },
};
