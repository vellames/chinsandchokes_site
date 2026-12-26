import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'Elo ile UFC rekorları: en iyi sayılar ve en büyük sürprizler',
    description:
      "Bir UFC dövüşçüsünün ulaştığı en yüksek Elo ve Elo'muzun en az beklediği galibiyetler.",
  },
  title: 'Elo rekorları',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    "Bir UFC dövüşçüsünün ulaştığı en iyi sayılar ve Elo'muzun en az beklediği galibiyetler. <link>Elo'muz nasıl çalışıyor</link>",
  empty: 'Rekorlar ilk Elo güncellemesinden sonra burada görünecek.',
  upsets: {
    title: 'En büyük sürprizler',
    text: "Şans, Elo'muzun dövüşten hemen önce kazanana verdiği şanstır. İkisi de en az üç puanlanmış gecede dövüşmüştü.",
    beat: (winner: string, loser: string) => `${winner}, ${loser} karşısında kazandı`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
    percent: (value: number) => `%${value}`,
    /** Under the percentage. Must stay short. */
    chance: 'şans',
  },
  peaks: {
    title: 'Ulaşılmış en yüksek Elo',
    text: 'Her dövüşçünün bir dövüşün hemen ardındaki en iyi sayısı; yalnızca o geceye kadar olanlar kullanılarak.',
    after: (event: string, day: string) => `${event} sonrası, ${day}`,
  },
  years: {
    title: 'Her yılın en iyi Elo puanı',
    text: 'O yıl dövüşen herkes arasında, yılın son dövüşünden sonraki en yüksek sayı.',
  },
};
