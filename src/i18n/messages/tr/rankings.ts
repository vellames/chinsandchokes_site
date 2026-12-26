import type { Messages } from '..';

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'Elo ile UFC sıralamaları: pound for pound ve bütün sıkletler',
    description:
      "Gerçekten en iyi kim? 1993'ten beri her sonuçtan hesaplanan kendi UFC sıralamalarımız: pound for pound ve bütün sıkletler.",
  },
  empty: { title: 'Sıralamalar yolda', text: 'İlk listeler yakında burada.' },
  title: 'Sıralamalar',
  intro:
    'Burada kimse oy vermiyor. Sayılarımız yalnızca sonuçlardan geliyor: kim kimi, nasıl yendi.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day: string) => `${day} tarihine kadarki dövüşler`,
  howEloWorks: "Elo'muz nasıl çalışıyor",
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'Bu sayfada',
  poundForPound: {
    title: 'Pound for pound',
    text: 'Kaç kilo olurlarsa olsunlar en iyi dövüşçüler. Erkekler ve kadınlar hiç karşılaşmadığı için her birinin ayrı listesi var.',
    /** The label of the two buttons that pick the list. */
    list: 'Liste',
    men: 'Erkekler',
    women: 'Kadınlar',
    /** `name` is the list: "Men's pound for pound". */
    seeAll: (fighters: number, name: string) => `${fighters} ismin hepsini gör: ${name}`,
  },
  divisions: {
    men: 'Erkek sıkletleri',
    women: 'Kadın sıkletleri',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top: number, day: string) =>
      `Her birinin ilk ${top} ismi. Her ismin altında, yalnızca referans olarak, UFC'nin kendi ${day} tarihli sıralamasındaki yeri var.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'Diğer sıralamalar',
    leagues: {
      title: "UFC'nin ötesi",
      note: 'PFL, KSW, Oktagon ve Rizin organizasyonlarının en iyileri.',
    },
    countries: { title: 'Ülkelere göre', note: 'En iyi dövüşçüler kimde, bugün ve tarihte.' },
    teams: { title: 'Takımlara göre', note: 'Şu an en iyi salonlar ve orada kimlerin çalıştığı.' },
    eras: {
      title: 'Her sıklete kim hükmetti',
      note: 'Her yılın sonundaki 1 numaramız, kemer maçlarıyla yan yana.',
    },
    timeMachine: {
      title: 'Herhangi bir gündeki sıralama',
      note: "1993'ten beri bir gün seç ve zirvede kimin olduğunu gör.",
    },
  },
  elo: {
    text: 'Kazanırsan sayı yükselir. Güçlü birini yenersen daha çok yükselir. Nasıl kazandığın da sayılır, ne kadar süredir ortada olmadığın da.',
    link: 'Açıklamanın tamamını oku',
  },
  list: {
    /** `name` is the list: "Lightweight", "Men's pound for pound". */
    metaTitle: (name: string) => `Elo ile UFC ${name} sıralaması`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names: readonly string[], more: number) =>
      `Yalnızca sonuçlardan, kendi sıralamamız: ${names.join(', ')} ve ${more} isim daha.`,
    all: 'Bütün sıralamalar',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters: number, day: string) =>
      `Elo'muza göre sıralanmış ${fighters} dövüşçü. ${day} tarihine kadarki dövüşler. <link>Nasıl çalışıyor</link>`,
    /** The label of the links to every other list. */
    lists: 'Sıralamalar',
    official: (day: string) =>
      `UFC sıralaması, UFC'nin ${day} tarihinde yayımladığı sıralamadır. Referans olarak gösteriyoruz; sayılarımızı değiştirmez.`,
  },
};
