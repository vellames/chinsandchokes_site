import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('id-ID');

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'Tema',
    system: 'Sistem',
    light: 'Terang',
    dark: 'Gelap',
    lightTheme: 'Tema terang',
    darkTheme: 'Tema gelap',
  },
  language: 'Bahasa',
  error: {
    kicker: 'Ada yang tidak beres',
    title: 'Wasit minta berdiri',
    text: 'Kami tidak bisa memuat halaman ini. Coba lagi sebentar lagi.',
    retry: 'Coba lagi',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak: number, when: string) => `Puncak ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right: boolean, name: string, points: number) =>
      `${right ? 'Benar' : 'Kali ini belum'}. Puncak ${name} lebih tinggi ${points} poin.`,
    sideBySide: 'Lihat keduanya berdampingan',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name: string) =>
      `Elo ${name} setelah setiap pertarungan. Pakai tombol panah kiri dan kanan untuk membacanya satu per satu.`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point: {
      day: string;
      result: string;
      opponent: string;
      elo: number;
      change: string;
    }) =>
      `${point.day}: ${point.result} melawan ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Win vs. Islam Makhachev". */
    versus: (result: string, opponent: string) => `${result} vs. ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo: number) => `Elo ${elo} malam itu`,
    /** Next to the change of the night: "+12 to Elo 1650". */
    toElo: (elo: number) => `menjadi Elo ${elo}`,
    roundByRound: 'Ronde demi ronde',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Menang',
    lostOrDrew: 'Kalah atau imbang',
    titleWon: 'Menang perebutan gelar',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Tampilkan',
    /** What a screen reader says of a button: "UFC, 12 fights". */
    option: (label: string, count: number) => `${label}, ${number(count)} pertarungan`,
  },
  roundExplorer: {
    choose: 'Pilih ronde',
    round: (number: number) => `Ronde ${number}`,
    /** The tab itself: as short as it gets. */
    tab: (number: number) => `R${number}`,
  },
  daily: {
    title: 'Siapa petarung ini?',
    intro:
      'Enam tebakan. Hijau limau berarti kamu benar. Panah menunjukkan apakah jawabannya lebih tinggi atau lebih rendah.',
    /** The title once it is over. */
    solved: (guesses: number) =>
      `Tertebak dalam ${['satu', 'dua', 'tiga', 'empat', 'lima', 'enam'][guesses - 1] ?? guesses} tebakan`,
    lost: (name: string) => `Jawabannya ${name}`,
    /** What a screen reader says of the blurred drawing. */
    picture: 'Gambar buram petarung hari ini',
    sharper: 'Gambarnya makin jelas setelah setiap tebakan.',
    field: 'Sebut nama petarung',
    submit: 'Tebak',
    left: (guesses: number) => `Sisa ${guesses} tebakan`,
    unknown: (name: string) => `Tidak ada petarung bernama “${name}”. Pilih satu dari daftar.`,
    repeated: (name: string) => `Kamu sudah mencoba ${name}.`,
    failed: 'Tebakan itu gagal terkirim. Coba lagi.',
    /** The name of the list, for screen readers. */
    yourGuesses: 'Tebakanmu',
    guess: (number: number) => `Tebakan ${number}`,
    /** Read aloud in a square: which way the answer is. */
    higher: 'jawabannya lebih tinggi',
    lower: 'jawabannya lebih rendah',
    right: 'benar',
    wrong: 'salah',
    seeFights: 'Lihat semua pertarungannya',
    card: 'Kartumu untuk dibagikan. Namanya tidak dibocorkan.',
    share: 'Bagikan kartumu',
    copied: 'Kartu disalin',
    /** The first line of the shared card: "Fighter of the day, Dec 25, 2026: 4/6". `score` is "4" or "X". */
    shared: (day: string, score: string) => `Petarung hari ini, ${day}: ${score}/6`,
    next: (hours: number, minutes: number) => `Petarung berikutnya dalam ${hours} j ${minutes} mnt`,
    run: 'Catatanmu',
    inARow: 'Hari berturut-turut',
    solvedOf: 'Tertebak',
    ofPlayed: (solved: number, played: number) => `${solved} dari ${played}`,
    best: 'Terbaik',
    guesses: (count: number) => `${count} tebakan`,
    note: 'Hanya disimpan di browser ini. Tanpa akun. Petarung baru setiap hari pada tengah malam ET.',
  },
  shareBar: {
    send: 'Kirim ke teman',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Tautan disalin',
  },
};
