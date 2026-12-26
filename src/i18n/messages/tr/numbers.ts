import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('tr');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: "Sayılarla UFC: dövüşler nasıl bitiyor ve Elo'muzun sınavı",
    description:
      "UFC dövüşleri her sıklette ve her yıl nasıl bitiyor, Elo'muzun favori gördüğü dövüşçü gerçekten ne sıklıkla kazandı.",
  },
  title: 'Sayılarla UFC',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights: number, since: string | null) =>
    `Dövüşler nasıl bitiyor ve Elo'muzun favori gördüğü dövüşçü gerçekten ne sıklıkla kazandı.${since ? ` ${since} yılından beri ${count(fights)} dövüşten.` : ''}`,
  empty: 'Sayılar, dövüşlerin ilk aktarımından sonra burada görünecek.',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part: number) => `%${(100 * part).toFixed(1).replace('.', ',')}`,
  elo: {
    title: "Elo'muz tutturuyor mu?",
    text: "Her dövüşten önce Elo'muz, sayısı yüksek olana bir kazanma şansı verir. %60 diyorsa o dövüşçü 10 dövüşün yaklaşık 6'sını kazanmalı. Olanlar şöyle.",
    /** `share` is a percentage already written out: "64.2%". */
    favored: (share: string, fights: number) =>
      `Favori gördüğü dövüşçü ${count(fights)} dövüşün ${share} kadarını kazandı.`,
    /** Column headers. */
    columns: {
      chance: 'Verdiği şans',
      fights: 'Dövüş',
      said: 'Dediği',
      won: 'Favori kazandı',
    },
    /** A range of chances, in percent. */
    band: (from: number, to: number) => (to === 100 ? `%${from} ve üzeri` : `%${from}–%${to}`),
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights: number) =>
      `Yalnızca bir kazananı olan ve iki dövüşçünün de arkasında ${nights} geceden fazla puanlanmış dövüş bulunan dövüşler: ondan önce bir sayı pek bir şey söylemez. Her şans yalnızca o geceye kadar olanları kullanır. Bir satırda az dövüş varsa birkaç puanlık fark şanstır. Kimin kazanacağını değil, Elo'muza göre kimin favori olduğunu söyler; bahis tavsiyesi de değildir. <link>Elo'muz nasıl çalışıyor</link>`,
  },
  divisions: {
    title: 'Her sıklette dövüşler nasıl bitiyor',
    text: 'Erkeklerde sıklet ağırlaştıkça daha çok dövüş nakavtla bitiyor. Hakemler, karar ya da beraberlik demek. Geriye kalan az sayıda dövüş diskalifiyeyle bitti.',
    /** Column header. */
    name: 'Sıklet',
  },
  years: {
    title: 'Dövüşler nasıl bitiyor, yıl yıl',
    text: 'İlk yıllarda az dövüş vardı ve başta hakem yoktu; bu yüzden o yılların sayıları inişli çıkışlı.',
    /** Column header. */
    name: 'Yıl',
  },
};
