import type { Messages } from '..';

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup: string) => `Kartu skor ${matchup}, ronde demi ronde`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline: string, dek: string, event: string, day: string) =>
      `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event: string, division: string, isTitle: boolean, day: string) =>
    `<event>${event}</event> · ${isTitle ? `Perebutan gelar ${division}` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: 'Siapa yang menang kalau mereka bertarung hari ini?',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: 'Dalam satu strip',
    scorecards: 'Kartu skor',
    elo: 'Poin Elo',
  },
  /** A chip and the title of its section. */
  roundByRound: 'Ronde demi ronde',
  /** A chip and the title of its section. */
  keepExploring: 'Jelajahi terus',
  strip: {
    title: 'Pertarungan dalam satu strip',
    text: 'Tiap batang condong ke petarung yang diberi ronde itu oleh juri AI kami. Makin panjang berarti ia makin yakin.',
  },
  scorecards: {
    title: 'Kartu skornya',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: 'Kartu skor saat pertarungan berakhir',
  },
  wholeFight: 'Seluruh pertarungan',
  lesson: 'Apa yang perlu diperhatikan lain kali',
  stories: 'Artikel dengan kedua petarung',
  more: (event: string) => `Lainnya dari ${event}`,
  fullCard: 'Lihat seluruh kartu pertarungan',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: 'Kalau mereka bertarung hari ini',
      note: 'Siapa yang diunggulkan Elo kami, dan angka-angkanya berdampingan.',
    },
    /** Under the name of each fighter. */
    fighter: 'Elo dari tahun ke tahun, semua pertarungan, dan statistik.',
    ranking: {
      title: (division: string) => `Peringkat ${division}`,
      note: (fighters: number) => `Semua ${fighters} petarung, menurut Elo kami.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division: string) => `Era ${division}`,
      note: 'No. 1 kami di akhir setiap tahun, di samping perebutan gelarnya.',
    },
    disagreed: {
      title: 'Keputusan juri lain seperti ini',
      note: 'Semua pertarungan tempat juri AI kami melihat pemenang berbeda.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place: number) => `No. ${place} di daftar kejutan terbesar`,
      note: 'Lihat kemenangan yang paling tidak diduga Elo kami.',
    },
  },
};
