import type { Messages } from '..';

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'Tema',
    system: 'Sistem',
    light: 'Açık',
    dark: 'Koyu',
    lightTheme: 'Açık tema',
    darkTheme: 'Koyu tema',
  },
  language: 'Dil',
  error: {
    kicker: 'Bir şeyler ters gitti',
    title: 'Hakem ayağa kaldırdı',
    text: 'Bu sayfayı yükleyemedik. Birazdan tekrar dene.',
    retry: 'Tekrar dene',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak: number, when: string) => `Zirve ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right: boolean, name: string, points: number) =>
      `${right ? 'Doğru' : 'Bu sefer olmadı'}. ${name} için zirve ${points} puan daha yüksek.`,
    sideBySide: 'İkisini yan yana gör',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name: string) =>
      `${name}: her dövüşten sonraki Elo. Dövüş dövüş okumak için sol ve sağ ok tuşlarını kullan.`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point: {
      day: string;
      result: string;
      opponent: string;
      elo: number;
      change: string;
    }) =>
      `${point.day}: ${point.result}, rakip ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Win vs. Islam Makhachev". */
    versus: (result: string, opponent: string) => `${result}, ${opponent} karşısında`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo: number) => `O gece Elo ${elo}`,
    /** Next to the change of the night: "+12 to Elo 1650". */
    toElo: (elo: number) => `ile Elo ${elo} oldu`,
    roundByRound: 'Raunt raunt',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Kazandı',
    lostOrDrew: 'Kaybetti ya da berabere',
    titleWon: 'Kazanılan kemer maçı',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Göster',
    /** What a screen reader says of a button: "UFC, 12 fights". */
    option: (label: string, count: number) => `${label}, ${count.toLocaleString('tr')} dövüş`,
  },
  roundExplorer: {
    choose: 'Bir raunt seç',
    round: (number: number) => `${number}. raunt`,
    /** The tab itself: as short as it gets. */
    tab: (number: number) => `R${number}`,
  },
  daily: {
    title: 'Bu dövüşçü kim?',
    intro:
      'Altı tahmin hakkı. Limon yeşili, bildin demek. Ok ise cevabın daha yüksek mi daha düşük mü olduğunu söyler.',
    /** The title once it is over. */
    solved: (guesses: number) =>
      `${['Bir', 'İki', 'Üç', 'Dört', 'Beş', 'Altı'][guesses - 1] ?? guesses} tahminde bildin`,
    lost: (name: string) => `Cevap: ${name}`,
    /** What a screen reader says of the blurred drawing. */
    picture: 'Günün dövüşçüsünün bulanık bir çizimi',
    sharper: 'Çizim her tahminden sonra netleşir.',
    field: 'Bir dövüşçü adı yaz',
    submit: 'Tahmin et',
    left: (guesses: number) => `${guesses} tahmin hakkı kaldı`,
    unknown: (name: string) => `“${name}” adında bir dövüşçü yok. Listeden birini seç.`,
    repeated: (name: string) => `Bunu zaten denedin: ${name}.`,
    failed: 'Gönderilemedi. Tekrar dene.',
    /** The name of the list, for screen readers. */
    yourGuesses: 'Tahminlerin',
    guess: (number: number) => `${number}. tahmin`,
    /** Read aloud in a square: which way the answer is. */
    higher: 'cevap daha yüksek',
    lower: 'cevap daha düşük',
    right: 'doğru',
    wrong: 'yanlış',
    seeFights: 'Bütün dövüşlerini gör',
    card: 'Paylaşman için kartın. İsmi ele vermez.',
    share: 'Kartını paylaş',
    copied: 'Kart kopyalandı',
    /** The first line of the shared card: "Fighter of the day, Dec 25, 2026: 4/6". `score` is "4" or "X". */
    shared: (day: string, score: string) => `Günün dövüşçüsü, ${day}: ${score}/6`,
    next: (hours: number, minutes: number) => `Sıradaki dövüşçüye ${hours} sa ${minutes} dk`,
    run: 'Serin',
    inARow: 'Üst üste gün',
    solvedOf: 'Bilinen',
    ofPlayed: (solved: number, played: number) => `${solved} / ${played}`,
    best: 'En iyi',
    guesses: (count: number) => `${count} tahmin`,
    note: 'Yalnızca bu tarayıcıda saklanır. Hesap yok. Her gün ABD Doğu saatiyle (ET) gece yarısı yeni bir dövüşçü.',
  },
  shareBar: {
    send: 'Bir arkadaşına gönder',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Bağlantı kopyalandı',
  },
};
