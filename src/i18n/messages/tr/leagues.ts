import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('tr');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'UFC dışında en iyi kim? PFL, KSW, Oktagon ve Rizin sıralamaları',
    description:
      'PFL, KSW, Oktagon ve Rizin için sıklet sıklet kendi sıralamalarımız; yalnızca sonuçlardan.',
  },
  empty: { title: 'Sıralamalar yolda', text: 'İlk listeler yakında burada.' },
  /** The way back to the UFC rankings. */
  ufc: 'UFC sıralamaları',
  title: "UFC'nin ötesi",
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day: string) =>
    `PFL, KSW, Oktagon ve Rizin organizasyonlarında en iyi kim? UFC sıralamalarımızdaki Elo'nun aynısı, yalnızca sonuçlardan. ${day} tarihine kadarki dövüşler.`,
  /** The label of the links to each promotion. */
  promotions: 'Organizasyonlar',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent: number, fights: number, since: number) =>
    `${since} yılından beri Elo'muzun favori gördüğü dövüşçü ${number(fights)} dövüşün %${percent} kadarını kazandı.`,
  /** The title of the list of leaders. */
  leaders: (name: string) => `Her ${name} sıkletinin 1 numarası`,
  seeAll: (name: string) => `${name} sıralamalarını gör`,
  how: {
    title: 'Kimler giriyor',
    who: 'Bir dövüşçünün organizasyonda iki dövüşü olmalı; sonuncusu son 18 ay içinde olmalı ve sonrasında başka yerde bildiğimiz bir dövüşü olmamalı. Bir sıklet için böyle beş dövüşçü gerekir.',
    missing:
      'Sayıları geçmiş dövüşlerde, her birinden önce yalnızca o ana kadar olanları kullanarak test ettik. Yeni emekli olmuş ya da organizasyon değiştirmiş biri hâlâ bir listede olabilir.',
    link: "Elo'muz nasıl çalışıyor",
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name: string) => `Elo ile ${name} sıralamaları`,
    metaDescription: (name: string, divisions: number) =>
      `${divisions} sıklette ${name} organizasyonunun en iyileri, Elo'muza göre: yalnızca sonuçlardan, her sayının hata payıyla.`,
    all: 'Bütün organizasyonlar',
    title: (name: string) => `${name} sıralamaları`,
    intro: (name: string, day: string) =>
      `Elo'muza göre her sıkletin ilk 10 ismi. Yalnızca ${name} dövüşlerini değil, bildiğimiz bütün profesyonel dövüşleri sayar. ${day} tarihine kadarki dövüşler.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points: number) =>
      `Her Elo puanının altındaki sayı onun hata payıdır. Üç seferden ikisinde gerçek seviye bunun içinde olmalı. Burada genellikle ±${points} civarında; bu yüzden listede komşu olanlar çoğu zaman ayırt edilemeyecek kadar yakın.`,
    note: "Rekor yalnızca bu organizasyondaki dövüşleri sayar. UFC'de dövüşmüş birinin sayfası son UFC dövüşünden sonraki Elo puanını gösterir, bu yüzden o sayı farklı olabilir.",
  },
  table: {
    fighter: 'Dövüşçü',
    elo: "Elo'muz",
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record: string, day: string) => `Burada ${record}, son dövüş ${day}`,
  },
};
