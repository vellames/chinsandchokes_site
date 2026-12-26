import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `Mengalahkan ${opponent}.`;
  return outcome === 'loss' ? `Kalah dari ${opponent}.` : `Melawan ${opponent}.`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: 'Artikel pertama segera hadir',
  /** A number as a share, in large type. */
  percent: (value: number) => `${value}%`,
  /** For search engines and shared links. */
  meta: {
    title: 'Peringkat UFC menurut Elo, dan setiap pertarungan dinilai ronde demi ronde',
    description:
      'Siapa petarung terbaik di UFC? Peringkat Elo kami sendiri, divisi demi divisi, dan setiap pertarungan ronde demi ronde, dengan kartu skor resmi di samping juri AI kami.',
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: 'Siapa petarung <best>terbaik</best> di UFC?',
    text: 'Setiap petarung dapat satu angka, Elo kami. Menang, angkanya naik. Kalahkan lawan kuat, naiknya lebih banyak.',
    howItWorks: 'Cara kerja angkanya',
    compare: 'Bandingkan dua petarung',
    leaders: 'Terbaik saat ini, di kelas mana pun',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division: string, champion: boolean, form: string | null) => {
      const title = champion ? `Juara ${division}` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed: number) => `Lihat ${listed} besar, pound for pound`,
  },
  moves: {
    title: (event: string) => `Siapa yang bergerak di ${event}`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline: string | null, day: string) =>
      `${headline ? `${headline}. ` : ''}Poin yang didapat atau hilang pada ${day}.`,
    climbs: 'Kenaikan terbesar',
    drops: 'Penurunan terbesar',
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
      `${against(outcome, opponent)} Sekarang ${elo}${place ? `, No. ${place.rank} di ${place.division.toLowerCase()}` : ''}`,
    seeAll: (fights: number) => `Lihat semua ${fights} pertarungan`,
  },
  eras: {
    kicker: 'Era',
    title: 'Siapa yang menguasai tiap divisi?',
    /** `reign` is how long, from the domain: "3 years in a row, 2018 to 2020". */
    text: (fighter: string, division: string, reign: string) =>
      `No. 1 di Elo kami pada akhir setiap tahun, di samping siapa yang memenangi perebutan gelar terakhir. ${fighter} adalah No. 1 kami di ${division.toLowerCase()} selama ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter: string, reign: string) => `${fighter}, ${reign}`,
    more: 'Lihat era-eranya',
  },
  question: {
    kicker: 'Coba tebak',
    title: 'Siapa yang mencapai Elo lebih tinggi?',
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event: string, day: string) => `setelah ${event}, ${day}`,
  },
  upset: {
    kicker: 'Kejutan terbesar yang tercatat',
    title: (winner: string, loser: string, chance: number) =>
      `${winner} mengalahkan ${loser}. Elo kami memberi sang pemenang peluang ${chance}%.`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO in round 1". */
    text: (ending: string, event: string, day: string) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: 'Di mana juri AI kami berbeda pendapat',
    text: 'Keputusan juri terbaru tempat ia melihat pemenang yang berbeda dari para juri resmi.',
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    roundByRound: 'Lihat pertarungan ini ronde demi ronde',
    also: 'Ia juga berbeda pendapat di sini',
    /** Both come from the domain: "Strickland, split decision" and "Chimaev 48–47". */
    cards: (official: string, ai: string | null) =>
      `Resmi: ${official}. Juri AI kami: ${ai ?? ''}.`,
    every: 'Semua pertarungan, ronde demi ronde',
  },
  divisions: {
    title: 'Siapa yang terbaik di tiap kelas',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay: string | null) =>
      `Urutan kami, dengan posisi tiap petarung di peringkat versi UFC sendiri${officialDay ? ` per ${officialDay}` : ''} sebagai pembanding.`,
    /** The name of the control that picks a division. */
    label: 'Divisi',
    full: (division: string) => `Peringkat lengkap ${division}`,
  },
  peaks: {
    title: 'Elo tertinggi yang pernah dicapai',
    text: 'Angka terbaik tiap petarung.',
    when: (event: string, day: string) => `Setelah ${event}, ${day}`,
    more: 'Semua rekor dan kejutan terbesar',
  },
  news: {
    title: 'Berita dan analisis',
    all: 'Semua artikel',
  },
};
