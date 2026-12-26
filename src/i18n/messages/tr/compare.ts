import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'İki UFC dövüşçüsünü karşılaştır',
    description:
      "Herhangi iki dövüşçü seç: Elo'muza göre favori kim, sayılar yan yana ve ortak rakipleri.",
  },
  title: 'İki dövüşçüyü karşılaştır',
  intro:
    "Elo'muzun kimi favori gördüğüne, yan yana sayılara ve ortak rakiplere karşı neler olduğuna bak.",
  same: 'Aynı dövüşçüyü iki kez seçtin. Bir taraf için başka birini seç.',
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name: string) => `Hangi “${name}”?`,
  none: (name: string) =>
    `“${name}” ile eşleşen dövüşçü yok. Yazımı kontrol et ya da yalnızca soyadını dene.`,
  /** Under a list of choices that was cut. */
  notListed: 'Listede yok mu? Tam adını yaz.',
  topTwo: '1 numaramız 2 numaramıza karşı',
  versus: (a: string, b: string) => `${a} vs. ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a: string, b: string, favored: boolean) =>
        `${a} vs. ${b}: ${favored ? "Elo'muza göre favori kim" : 'yan yana'}`,
      description: (a: string, b: string) =>
        `${a} ve ${b} yan yana: Elo, rekor, erişim, vuruşlar, takedownlar ve ortak rakipler.`,
    },
    /** The text that goes with a shared link. */
    share: (a: string, b: string, favored: boolean) =>
      `${a} vs. ${b}${favored ? ': kim kazanır?' : ', yan yana'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'Bu sayfada',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'Sayılar yan yana',
      /** Also the title of the section when they met once. */
      meetings: 'Daha önce karşılaştılar',
      shared: 'Ortak rakipler',
      latest: 'Son dövüşler',
      careers: 'Yıllar içinde Elo',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times: number) => `Daha önce ${times} kez karşılaştılar`,
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    gaps: {
      title: 'En çok nerede ayrışıyorlar',
      text: 'Aşağıdaki sayılara göre aralarındaki en büyük farklar.',
    },
    shared: {
      title: (opponents: number) =>
        opponents === 1 ? 'Bir ortak rakip' : `${opponents} ortak rakip`,
      /** A column header: the opponent both fought. */
      against: 'Rakip',
    },
    careers: {
      title: "Elo'muzda iki kariyer",
      text: "Her dövüşün hemen ardından Elo'muz.",
      /** The name of the chart, for screen readers. */
      chart: (a: string, b: string) => `${a} ve ${b}: her dövüşten sonraki Elo`,
    },
    chanceNote:
      "Bu şans yalnızca Elo'muzdan geliyor: kim kimi, nasıl yendi. Stiller, sakatlıklar, yaş ya da son dakikada kabul edilen dövüşler hakkında hiçbir şey bilmiyor. 2021'den beri yapılan dövüşlerdeki bir testte, %60 ile %70 arasında şans verdiğimiz favoriler %66 oranında kazandı. Bahis tavsiyesi değildir.",
  },
};
