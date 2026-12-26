import type { Messages } from '..';

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name: string) => `Kim ${name} gibi dövüşüyor?`,
    description: (name: string, other: string) =>
      `Karşılaştırdığımız herkes arasında ${name} tarzına en yakın isim ${other}: yerde geçen süre, kontrol, vuruşlar ve takedownlar yan yana.`,
  },
  kicker: (name: string) => `Kim ${name} gibi dövüşüyor?`,
  title: {
    star: (name: string) => `En yakın yıldız: ${name}`,
    /** When nobody with an Elo of 2200 can be compared. */
    anyone: (name: string) => `En yakın isim: ${name}`,
  },
  /** Two lines of a small block: this one, then "99.3%". */
  closerThan: 'Daha yakın olduğu oran',
  /** `share` is written out ("99.3%"). */
  men: (other: string, name: string, share: string) =>
    `Karşılaştırdığımız erkeklerin ${share} kadarı, tarz olarak ${name} ile ${other} kadar yakın değil.`,
  women: (other: string, name: string, share: string) =>
    `Karşılaştırdığımız kadınların ${share} kadarı, tarz olarak ${name} ile ${other} kadar yakın değil.`,
  notQuality: 'Bu, ne kadar iyi olduklarıyla değil, nasıl dövüştükleriyle ilgili.',
  percent: (share: number | string) => `%${String(share).replace('.', ',')}`,
  habits: {
    title: 'Yedi alışkanlık, yan yana',
    intro: 'Her çizgi, karşılaştırdığımız herkes arasındaki en düşükten en yükseğe gider.',
    biggest: 'En büyük fark',
    /** Read aloud in place of the line. */
    both: (a: string, one: string, b: string, other: string) => `${a}: ${one}. ${b}: ${other}.`,
  },
  habit: {
    ground: 'Yerde geçen süre',
    control: 'Kontrolde geçen süre',
    taken: 'Yenen vuruşlar',
    takedowns: 'Takedown denemeleri',
    submissions: 'Submission denemeleri',
    head: 'Kafaya giden vuruşların payı',
    landed: 'İsabet eden vuruşlar',
  },
  list: {
    stars: 'Sonraki en yakınlar',
    everyone: 'Herkes arasında en yakınlar',
    /** The two lists. */
    label: 'Kiminle karşılaştırılsın',
    elo: (elo: number) => `Elo ${elo} ve üzeri`,
    all: 'Herkes',
    none: 'Karşılaştırılacak bu kadar yüksek Elo puanlı başka kimse yok. Herkesin olduğu listeyi dene.',
  },
  /** Under a name in the list: what sets that fighter apart the most. */
  more: {
    distance: 'Mesafede daha çok süre',
    clinch: 'Klinçte daha çok süre',
    ground: 'Yerde daha çok süre',
    head: 'Vuruşların daha çoğu kafaya',
    body: 'Vuruşların daha çoğu gövdeye',
    leg: 'Vuruşların daha çoğu bacaklara',
    control: 'Kontrolde daha çok süre',
    controlled: 'Kontrol altında daha çok süre',
    landed: 'Daha çok vuruş isabet ettiriyor',
    taken: 'Daha çok vuruş yiyor',
    takedowns: 'Daha çok takedown denemesi',
    submissions: 'Daha çok submission denemesi',
    knockdowns: 'Daha çok knockdown',
  },
  less: {
    distance: 'Mesafede daha az süre',
    clinch: 'Klinçte daha az süre',
    ground: 'Yerde daha az süre',
    head: 'Vuruşların daha azı kafaya',
    body: 'Vuruşların daha azı gövdeye',
    leg: 'Vuruşların daha azı bacaklara',
    control: 'Kontrolde daha az süre',
    controlled: 'Kontrol altında daha az süre',
    landed: 'Daha az vuruş isabet ettiriyor',
    taken: 'Daha az vuruş yiyor',
    takedowns: 'Daha az takedown denemesi',
    submissions: 'Daha az submission denemesi',
    knockdowns: 'Daha az knockdown',
  },
  about: {
    title: (name: string) => `Peki ya ${name}?`,
    text: (name: string, share: string) =>
      `${share} oranından daha yakın. ${name} için en büyük fark şurada:`,
  },
  note: 'Bu sitede pozisyonları süre tutularak ölçülmüş dövüş rauntlarından; altı dövüşü ve 40 dakika ya da daha fazlası olan herkes için. Vuruşlar, takedownlar ve submissionlar 15 dakika başınadır.',
};
