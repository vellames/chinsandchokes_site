import type { Messages } from '..';

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup: string) => `${matchup}: puan kartı, raunt raunt`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline: string, dek: string, event: string, day: string) =>
      `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event: string, division: string, isTitle: boolean, day: string) =>
    `<event>${event}</event> · ${isTitle ? `${division} kemer maçı` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: 'Bugün dövüşseler kim kazanır?',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: 'Tek şeritte',
    scorecards: 'Puan kartları',
    elo: 'Elo puanları',
  },
  /** A chip and the title of its section. */
  roundByRound: 'Raunt raunt',
  /** A chip and the title of its section. */
  keepExploring: 'Keşfetmeye devam et',
  strip: {
    title: 'Tek şeritte dövüş',
    text: 'Her çubuk, yapay zekâ hakemimizin raundu verdiği dövüşçüye doğru uzanır. Ne kadar uzunsa o kadar emindi.',
  },
  scorecards: {
    title: 'Puan kartları',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: 'Dövüş bittiği andaki puan kartları',
  },
  wholeFight: 'Dövüşün tamamı',
  lesson: 'Bir dahaki sefere nelere bakmalı',
  stories: 'İki dövüşçünün de geçtiği haberler',
  more: (event: string) => `${event}: diğer dövüşler`,
  fullCard: 'Kartın tamamını gör',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: 'Bugün dövüşselerdi',
      note: "Elo'muza göre favori kim ve sayılar yan yana.",
    },
    /** Under the name of each fighter. */
    fighter: 'Yıllar içinde Elo, bütün dövüşler ve istatistikler.',
    ranking: {
      title: (division: string) => `${division} sıralaması`,
      note: (fighters: number) => `${fighters} dövüşçünün tamamı, Elo'muza göre.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division: string) => `${division} dönemleri`,
      note: 'Her yılın sonundaki 1 numaramız, kemer maçlarıyla yan yana.',
    },
    disagreed: {
      title: 'Buna benzer başka kararlar',
      note: 'Yapay zekâ hakemimizin farklı bir kazanan gördüğü bütün dövüşler.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place: number) => `En büyük sürprizlerde ${place} numara`,
      note: "Elo'muzun en az beklediği galibiyetleri gör.",
    },
  },
};
