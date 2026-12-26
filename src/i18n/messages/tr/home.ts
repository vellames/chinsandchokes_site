import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `${opponent} karşısında kazandı.`;
  return outcome === 'loss' ? `${opponent} karşısında kaybetti.` : `${opponent} ile dövüştü.`;
};

/** "Hafif Sıklette"; a list or a name the table doesn't have gets a word that can take the suffix. */
const inDivision = (division: string) => {
  if (division.endsWith('Sıklet')) return `${division}te`;
  return /pound for pound$/i.test(division) ? `${division} listesinde` : `${division} sıkletinde`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: 'İlk haberler yolda',
  /** A number as a share, in large type. */
  percent: (value: number) => `%${value}`,
  /** For search engines and shared links. */
  meta: {
    title: 'Elo ile UFC sıralamaları ve raunt raunt puanlanmış bütün dövüşler',
    description:
      "UFC'nin en iyi dövüşçüsü kim? Sıklet sıklet kendi Elo sıralamalarımız ve raunt raunt bütün dövüşler; resmî kartlar yapay zekâ hakemimizle yan yana.",
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: "UFC'nin <best>en iyi</best> dövüşçüsü kim?",
    text: "Her dövüşçünün tek bir sayısı var: Elo'muz. Kazanırsan yükselir. Güçlü birini yenersen daha çok yükselir.",
    howItWorks: 'Sayı nasıl çalışıyor',
    compare: 'İki dövüşçüyü karşılaştır',
    leaders: 'Şu an en iyiler, hangi sıklette olursa olsun',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division: string, champion: boolean, form: string | null) => {
      const title = champion ? `${division} şampiyonu` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed: number) => `Pound for pound ilk ${listed} ismi gör`,
  },
  moves: {
    title: (event: string) => `${event}: kimler hareket etti`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline: string | null, day: string) =>
      `${headline ? `${headline}. ` : ''}${day} tarihinde kazanılan ya da kaybedilen puanlar.`,
    climbs: 'En büyük yükselişler',
    drops: 'En büyük düşüşler',
    /** Who gained points: the result, then how the fight ended (`ending`, like "Split decision"). */
    climbed: (outcome: Outcome, opponent: string, ending: string) =>
      `${against(outcome, opponent)} ${ending}`,
    /** Who lost points: the result, then today's Elo and, in our top 15, the place in the division. */
    dropped: (
      outcome: Outcome,
      opponent: string,
      elo: number,
      place: { rank: number; division: string } | null,
    ) =>
      `${against(outcome, opponent)} Şimdi ${elo}${place ? `, ${inDivision(place.division)} ${place.rank} numara` : ''}`,
    seeAll: (fights: number) => `${fights} dövüşün hepsini gör`,
  },
  eras: {
    kicker: 'Dönemler',
    title: 'Her sıklete kim hükmetti?',
    /** `reign` is how long, from the domain: "3 years in a row, 2018 to 2020". */
    text: (fighter: string, division: string, reign: string) =>
      `Her yılın sonunda Elo'muzun 1 numarası, son kemer maçını kazanan isimle yan yana. ${fighter}, ${inDivision(division)} 1 numaramızdı: ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter: string, reign: string) => `${fighter}, ${reign}`,
    more: 'Dönemleri gör',
  },
  question: {
    kicker: 'Bir tahmin yap',
    title: 'Kim daha yüksek bir Elo puanına ulaştı?',
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event: string, day: string) => `${event} sonrası, ${day}`,
  },
  upset: {
    kicker: 'Kayıtlardaki en büyük sürpriz',
    title: (winner: string, loser: string, chance: number) =>
      `${winner}, ${loser} karşısında kazandı. Elo'muz kazanana %${chance} şans veriyordu.`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO in round 1". */
    text: (ending: string, event: string, day: string) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: 'Yapay zekâ hakemimizin farklı gördüğü dövüşler',
    text: 'Resmî hakemlerden farklı bir kazanan gördüğü son kararlar.',
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    roundByRound: 'Bu dövüşü raunt raunt gör',
    also: 'Burada da farklı gördü',
    /** Both come from the domain: "Strickland, split decision" and "Chimaev 48–47". */
    cards: (official: string, ai: string | null) =>
      `Resmî: ${official}. Yapay zekâ hakemimiz: ${ai ?? ''}.`,
    every: 'Bütün dövüşler, raunt raunt',
  },
  divisions: {
    title: 'Her sıklette en iyi kim',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay: string | null) =>
      `Bizim sıralamamız; referans olarak her dövüşçünün UFC'nin kendi${officialDay ? `, ${officialDay} tarihli` : ''} sıralamasındaki yeriyle birlikte.`,
    /** The name of the control that picks a division. */
    label: 'Sıklet',
    full: (division: string) => `${division} sıralamasının tamamı`,
  },
  peaks: {
    title: 'Ulaşılmış en yüksek Elo',
    text: 'Her dövüşçünün en iyi sayısı.',
    when: (event: string, day: string) => `${event} sonrası, ${day}`,
    more: 'Bütün rekorlar ve en büyük sürprizler',
  },
  news: {
    title: 'Haberler ve analizler',
    all: 'Bütün haberler',
  },
};
