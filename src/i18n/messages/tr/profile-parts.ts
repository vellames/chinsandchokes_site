import type { Messages } from '..';

const capitalize = (text: string) => text.charAt(0).toLocaleUpperCase('tr') + text.slice(1);

/** "Hafif Sıklette"; a list or a name the table doesn't have gets a word that can take the suffix. */
const inDivision = (division: string) => {
  if (division.endsWith('Sıklet')) return `${division}te`;
  return /pound for pound$/i.test(division) ? `${division} listesinde` : `${division} sıkletinde`;
};

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: "Elo'muz",
    highestElo: 'En yüksek Elo',
    ourRanking: 'Sıralamamız',
    /** A place in a ranking. */
    rank: (rank: number) => `${rank} numara`,
    /** A place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `${inDivision(division)} ${rank} numara`,
    notRanked: 'Sıralamada yok',
    /** The label of a record in one promotion: "In the UFC". */
    inPromotion: (promotion: string) => `${promotion} içinde`,
    born: 'Doğum',
    height: 'Boy',
    reach: 'Erişim',
    stance: 'Duruş',
    /** A reach, in inches. */
    inches: (inches: number) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole: number) => `%${whole}`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: 'Karar',
      koTko: 'KO/TKO',
      submission: 'Submission',
      disqualification: 'Diskalifiye',
    },
    averageFight: 'Ortalama bir dövüşte',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: '1 numaramız',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: 'Son kemer maçı',
    /** Between the two names of a matchup. */
    versus: 'vs.',
  },
  careerList: {
    /** Column headers. */
    opponent: 'Rakip',
    howAndWhere: 'Nasıl ve nerede',
    points: 'Puan',
    eloAfter: 'Sonraki Elo',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo: number) => `O gece Elo ${elo}`,
    /** A badge on a title fight: keep it short. */
    title: 'Kemer',
    /** A kind of decision as the domain names it ("split decision"), as the start of a line. */
    decision: (name: string) => capitalize(name),
    /**
     * "Submission, round 2, 3:41", "Round 3", "Split decision". `method` is already in the reader's language,
     * `round` is null when the fight went the distance and `time` is the clock of the last round.
     */
    ending: (method: string | null, round: number | null, time: string | null) => {
      const when = round === null ? null : `${round}. raunt${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event: string | null, day: string) => (event ? `${event}, ${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card: string) => `Yapay zekâ hakemimiz: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: 'Farklı kazanan',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name: string, teams: readonly string[]) =>
      `${name}, çalıştığı yer: ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before: number, after: number) =>
      `<sr>, önce ${before}, sonra </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 before the next". */
    beforeNext: (change: string) => `Bir sonrakinden önce: ${change}`,
    /** Opens the reason for the points: "Why +45". `<sr>` is only for screen readers. */
    why: (change: string, opponent: string) => `Neden ${change}<sr> (rakip: ${opponent})</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'Raunt raunt',
    seeFight: 'Dövüşü gör',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link: string, opponent: string, day: string) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'Birinci dövüşçü',
    second: 'İkinci dövüşçü',
    submit: 'Karşılaştır',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: 'Üst sıra: 1 numaramız. Alt sıra: son kemer maçı.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: {
      win: 'Galibiyet',
      loss: 'Mağlubiyet',
      draw: 'Beraberlik',
      noContest: 'Sonuçsuz',
    },
    /**
     * A shaded stretch of the chart: "Lightweight title, Jun 1, 2024 to Jun 28, 2025", or "..., since May 9,
     * 2026" while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division: string, from: string, to: string | null) =>
      `${division} kemeri, ${to ? `${from} – ${to}` : `${from} tarihinden beri`}`,
    chartIntro: "Her dövüşün hemen ardından Elo'muz. O geceyi görmek için bir nokta seç.",
    mostWon: 'En çok kazanılan puan',
    mostLost: 'En çok kaybedilen puan',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent: string, day: string) => `${opponent} karşısında, ${day}`,
    shaded:
      'Gölgeli alan: bir kemer maçı galibiyetinden, o sıklette başka biri kemer maçı kazanana kadar. Bırakılan ya da geri alınan kemerler verilerimizde yok.',
    bestWins: 'En iyi galibiyetler',
    bestWinsIntro: (name: string) =>
      `${name} tarafından yenilen en güçlü dövüşçüler, o gece sahip oldukları Elo puanına göre.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how: string, day: string) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: 'O geceki Elo',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws: boolean) =>
      `Rekor<sr>, önce galibiyetler${draws ? ', sonda beraberlikler' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count: number) => `Son ${count}`,
    teams: (count: number): string => (count > 1 ? 'Takımlar' : 'Takım'),
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo: number, day: string | null) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: 'dakika başına isabet eden önemli vuruş',
    ofThrown: (percent: number) => `atılanların %${percent} kadarı`,
    absorbed: 'dakika başına yenen önemli vuruş',
    takedowns: '15 dakika başına takedown',
    ofTried: (percent: number) => `denenenlerin %${percent} kadarı`,
    /** Under a percentage: "45% of the time in control of the opponent". */
    control: 'oranında rakibini kontrol altında tutuyor',
    intro: (minutes: number) =>
      `Bu sitedeki dövüşlerin ${minutes} dakikasından. Önemli vuruş, mesafeden atılan her vuruş ile yakın mesafede ve yerde atılan sert vuruşlardır.`,
    endings: 'Dövüşler nasıl bitti',
    /** Column headers. */
    method: 'Yöntem',
    won: 'Kazanılan',
    lost: 'Kaybedilen',
    legend: 'Limon yeşili: kazanılan. Çerçeve: kaybedilen. Yalnızca bu sitedeki dövüşler.',
    agreement: (same: number, decisions: number) =>
      `Yapay zekâ hakemimiz <b>${decisions} kararın ${same} tanesinde</b> resmî hakemlerle aynı kazananı seçti.`,
  },
  fighterMap: {
    /** Follows "51% of the time in control of the opponent". */
    title: 'Bu kontrol nerede gerçekleşiyor',
    more: (name: string) => `${name} dövüşleri çoğu dövüşçününkinden daha çok yere iniyor.`,
    less: (name: string) => `${name} dövüşleri çoğu dövüşçününkinden daha az yere iniyor.`,
    same: (name: string) => `${name} dövüşleri aşağı yukarı herkesinki kadar yere iniyor.`,
    /** Times are written out: "7:39". */
    controls: (name: string, time: string, average: string) =>
      `15 dakikalık bir dövüşte ${name}, ${time} boyunca kontrolü elinde tutuyor. Ortalama dövüşçüde bu süre ${average}.`,
    /** What a screen reader calls the three blocks. */
    places: 'Dövüşler nerede geçiyor',
    percent: (share: number) => `%${share}`,
    /** One word each, under a percentage. */
    place: { distance: 'Mesafe', clinch: 'Klinç', ground: 'Yer' },
    averagePlaces: (distance: number, clinch: number, ground: number) =>
      `Ortalama dövüşçü: %${distance} mesafede, %${clinch} klinçte, %${ground} yerde.`,
    byPosition: 'Pozisyona göre kontrol süresi',
    position: {
      halfGuard: 'Yarım guard',
      back: 'Sırt',
      guard: 'Guard',
      side: 'Yan kontrol',
      mount: 'Mount',
      ground: 'Yerde başka pozisyon',
      clinch: 'Klinç',
    },
    positionNote: 'Dövüşün her 15 dakikası başına dakika. Çizgi ortalama dövüşçüyü gösterir.',
    strikes: 'Önemli vuruşlar nereye isabet ediyor',
    target: { head: 'Kafa', body: 'Gövde', leg: 'Bacaklar' },
    /** `value` is a time or a percentage. */
    average: (value: string) => `Ortalama dövüşçü: ${value}`,
    alike: (name: string) => `Kim ${name} gibi dövüşüyor?`,
    closestStar: (name: string) => `Yıldızlar arasında en yakın isim: ${name}`,
    closest: (name: string) => `En yakın isim: ${name}`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a: string, b: string) => `${a} vs. ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division: string, a: number, b: number) =>
      `${division} · sıralamamızda ${a} numara vs. ${b} numara`,
    /** Under a name: "No. 3 at Lightweight", "Not ranked at Lightweight", "Not ranked". */
    place: (rank: number | null, division: string | null) => {
      if (!division) return rank ? `${rank} numara` : 'Sıralamada yok';
      return `${inDivision(division)} ${rank ? `${rank} numara` : 'sıralamada yok'}`;
    },
    compareOthers: 'Başka iki dövüşçüyü karşılaştır',
    favors: "Elo'muza göre favori",
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name: string, elo: number) => `<sr>şans: </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count: number): string =>
      count === 1 ? 'Bu haberdeki dövüşçü' : 'Bu haberdeki dövüşçüler',
    ranked: (rank: number, division: string, champion: boolean) =>
      `${champion ? 'UFC şampiyonu. ' : ''}Sıralamamızda ${inDivision(division)} ${rank} numara`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: 'Rekor ve bütün dövüşler',
  },
  reignList: {
    /** Column headers. */
    years: 'Yıllar',
    bestElo: 'En iyi Elo',
    widestLead: 'En büyük fark',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: 'Son kemer maçı:',
    /** What a screen reader calls the list. */
    label: (division: string) => `${division}: bütün 1 numaralar`,
    yearCount: (years: number) => `${years} yıl`,
    points: (points: number) => `${points} puan`,
    /** A badge on three years or more as our No. 1; short. */
    era: 'Dönem',
    /** The years of a spell as our No. 1, in words. */
    span: (from: number, to: number) => (from === to ? String(from) : `${from}–${to}`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name: string, span: string) => `Her yılı göster: ${name}, ${span}`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name: string, span: string) => `${name}, ${span}, yıl yıl`,
    year: 'Yıl',
    elo: 'Elo',
    lead: '2 numaramızla fark',
    endOf: (year: number) => `${year} sonu`,
    noTitleFight: 'Henüz kemer maçı yok',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: 'Aynı dövüşçü',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: 'Dövüşler yükleniyor',
    fighters: 'Dövüşçüler yükleniyor',
  },
  sideBySide: {
    title: 'Sayılar yan yana',
    intro: (a: string, b: string) =>
      `Solda ${a}, sağda ${b}. Biri daha iyiyse, limon yeşili daha iyi sayıyı gösterir.`,
    /** A fact we don't have. */
    unknown: 'Bilinmiyor',
    /** The name of a group of rows, and of its first row. */
    ourElo: "Elo'muz",
    ufcRanking: 'UFC sıralaması',
    ufcRankingHint: "Referans için. Elo'muzu asla beslemez.",
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'Sıralamada yok',
    record: 'Rekor',
    proRecord: 'Profesyonel rekor',
    body: 'Fizik',
    bodyNote: 'Burada daha iyi ya da daha kötü yok',
    averageNote: 'Bu sitedeki UFC, Contender Series ve Road to UFC dövüşleri',
    landed: 'Dakika başına isabet eden önemli vuruş',
    moreIsBetter: 'Çok olan daha iyi',
    absorbed: 'Dakika başına yenen önemli vuruş',
    fewerIsBetter: 'Az olan daha iyi',
    accuracy: 'İsabet eden önemli vuruşlar',
    ofThrown: 'Atılanlar içinde',
    takedowns: '15 dakika başına takedown',
    control: 'Kontrolde geçen süre',
    ofFight: 'Dövüşün ne kadarı',
  },
  sourcesBox: {
    title: 'Nereden biliyoruz',
  },
};
