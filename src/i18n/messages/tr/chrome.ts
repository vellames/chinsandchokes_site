import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: 'Ayakta vuruştan yer oyununa',
  description:
    'Her UFC dövüşçüsü için bir Elo, her raunt için bir yapay zekâ hakemi ve önemli dövüş haberleri.',
  skipToContent: 'İçeriğe geç',
  header: {
    sections: 'Bölümler',
    rankings: 'Sıralamalar',
    fighters: 'Dövüşçüler',
    compare: 'Karşılaştır',
    aiJudge: 'Yapay zekâ hakemi',
    news: 'Haberler',
    records: 'Rekorlar',
    eras: 'Dönemler',
    findFighter: 'Dövüşçü bul',
  },
  footer: {
    theme: 'Tema',
    explore: 'Keşfet',
    follow: 'Takip et',
    rss: 'RSS akışı',
    links: {
      rankings: 'Elo sıralamaları',
      leagues: 'PFL, KSW, Oktagon ve Rizin sıralamaları',
      elo: "Elo'muz nasıl çalışıyor",
      countries: 'Ülkelere göre sıralama',
      teams: 'Takımlara göre sıralama',
      records: 'En iyi sayılar ve en büyük sürprizler',
      numbers: "Dövüşler nasıl bitiyor ve Elo'muzun sınavı",
      eras: 'Her sıklete kim hükmetti',
      fighters: 'Bütün dövüşçüler',
      compare: 'İki dövüşçüyü karşılaştır',
      fights: 'Dövüşler, raunt raunt',
      judge: 'Yapay zekâ hakemimiz nasıl çalışıyor',
      judges: 'Sayılarla UFC hakemleri',
      closest: 'Puanlanmış en yakın dövüşler',
      timeMachine: 'Herhangi bir gündeki sıralama',
      path: 'İki dövüşçü arasında bir yol',
      daily: 'Günün dövüşçüsü',
      news: 'Haberler ve analizler',
    },
  },
  notFound: {
    title: 'Pes etti',
    text: 'Bu sayfa yok ya da haber yayından kaldırıldı.',
    home: 'Ana sayfaya dön',
  },
};
