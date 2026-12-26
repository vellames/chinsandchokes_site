import type { Messages } from '..';

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: 'Elo kami',
    highestElo: 'Elo tertinggi',
    ourRanking: 'Peringkat kami',
    /** A place in a ranking. */
    rank: (rank: number) => `No. ${rank}`,
    /** A place in our ranking of a division: "No. 3 di Kelas Ringan". */
    rankAt: (rank: number, division: string) => `No. ${rank} di ${division}`,
    notRanked: 'Tanpa peringkat',
    /** The label of a record in one promotion: "Di UFC". */
    inPromotion: (promotion: string) => `Di ${promotion}`,
    born: 'Lahir',
    height: 'Tinggi',
    reach: 'Jangkauan',
    stance: 'Kuda-kuda',
    /** A reach, in inches. */
    inches: (inches: number) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole: number) => `${whole}%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: 'Keputusan juri',
      koTko: 'KO/TKO',
      submission: 'Submission',
      disqualification: 'Diskualifikasi',
    },
    averageFight: 'Rata-rata per pertarungan',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: 'No. 1 kami',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: 'Perebutan gelar terakhir',
    /** Between the two names of a matchup. */
    versus: 'vs.',
  },
  careerList: {
    /** Column headers. */
    opponent: 'Lawan',
    howAndWhere: 'Bagaimana dan di mana',
    points: 'Poin',
    eloAfter: 'Elo sesudahnya',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo: number) => `Elo ${elo} malam itu`,
    /** A badge on a title fight: keep it short. */
    title: 'Gelar',
    /** A kind of decision as the domain names it ("keputusan terbelah"), as the start of a line. */
    decision: (name: string) => capitalize(name),
    /**
     * "Submission, ronde 2, 3:41", "Ronde 3", "Keputusan terbelah". `method` is already in the reader's language,
     * `round` is null when the fight went the distance and `time` is the clock of the last round.
     */
    ending: (method: string | null, round: number | null, time: string | null) => {
      const when =
        round === null
          ? null
          : `${method ? 'ronde' : 'Ronde'} ${round}${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event: string | null, day: string) => (event ? `${event}, ${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card: string) => `Juri AI kami: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: 'Pemenang berbeda',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name: string, teams: readonly string[]) =>
      `${name} berlatih di ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before: number, after: number) =>
      `<sr>, dari ${before} menjadi </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 sebelum yang berikutnya". */
    beforeNext: (change: string) => `${change} sebelum yang berikutnya`,
    /** Opens the reason for the points: "Kenapa +45". `<sr>` is only for screen readers. */
    why: (change: string, opponent: string) => `Kenapa ${change}<sr> melawan ${opponent}</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'Ronde demi ronde',
    seeFight: 'Lihat pertarungannya',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link: string, opponent: string, day: string) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'Petarung pertama',
    second: 'Petarung kedua',
    submit: 'Bandingkan',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: 'Baris atas: No. 1 kami. Baris bawah: perebutan gelar terakhir.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: { win: 'Menang', loss: 'Kalah', draw: 'Imbang', noContest: 'No contest' },
    /**
     * A shaded stretch of the chart: "Gelar Kelas Ringan, 1 Jun 2024 sampai 28 Jun 2025", or "..., sejak 9 Mei
     * 2026" while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division: string, from: string, to: string | null) =>
      `Gelar ${division}, ${to ? `${from} sampai ${to}` : `sejak ${from}`}`,
    chartIntro:
      'Elo kami tepat setelah setiap pertarungan. Pilih satu titik untuk melihat malam itu.',
    mostWon: 'Poin terbanyak yang didapat',
    mostLost: 'Poin terbanyak yang hilang',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent: string, day: string) => `vs. ${opponent}, ${day}`,
    shaded:
      'Diarsir: dari kemenangan di perebutan gelar sampai petarung lain memenangi perebutan gelar di divisi itu. Sabuk yang dilepas atau dicabut tidak ada di data kami.',
    bestWins: 'Kemenangan terbaik',
    bestWinsIntro: (name: string) =>
      `Petarung-petarung terkuat yang dikalahkan ${name}, menurut Elo mereka malam itu.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how: string, day: string) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: 'Elo malam itu',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws: boolean) =>
      `Rekor<sr>, kemenangan di depan${draws ? ' dan imbang di akhir' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count: number) => `${count} terakhir`,
    teams: (): string => 'Tim',
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo: number, day: string | null) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: 'serangan signifikan yang masuk per menit',
    ofThrown: (percent: number) => `${percent}% dari yang dilepaskan`,
    absorbed: 'serangan signifikan yang diterima per menit',
    takedowns: 'takedown per 15 menit',
    ofTried: (percent: number) => `${percent}% dari yang dicoba`,
    /** Under a percentage: "45% dari waktu mengontrol lawan". */
    control: 'dari waktu mengontrol lawan',
    intro: (minutes: number) =>
      `Dari ${minutes} menit pertarungan di situs ini. Serangan signifikan adalah semua serangan dari jarak jauh, ditambah yang keras dari jarak dekat dan dalam pertarungan bawah.`,
    endings: 'Bagaimana pertarungannya berakhir',
    /** Column headers. */
    method: 'Cara',
    won: 'Menang',
    lost: 'Kalah',
    legend: 'Hijau limau: menang. Garis tepi: kalah. Hanya pertarungan di situs ini.',
    agreement: (same: number, decisions: number) =>
      `Juri AI kami memilih pemenang yang sama dengan para juri resmi di <b>${same} dari ${decisions}</b> keputusan juri.`,
  },
  fighterMap: {
    /** Follows "51% of the time in control of the opponent". */
    title: 'Di mana kontrol itu terjadi',
    more: (name: string) =>
      `Pertarungan ${name} lebih sering berlanjut ke bawah dibanding kebanyakan petarung.`,
    less: (name: string) =>
      `Pertarungan ${name} lebih jarang berlanjut ke bawah dibanding kebanyakan petarung.`,
    same: (name: string) =>
      `Pertarungan ${name} berlanjut ke bawah kira-kira sesering petarung lain.`,
    /** Times are written out: "7:39". */
    controls: (name: string, time: string, average: string) =>
      `Dalam pertarungan 15 menit, ${name} memegang kontrol selama ${time}. Rata-rata petarung memegang kontrol selama ${average}.`,
    /** What a screen reader calls the three blocks. */
    places: 'Di mana pertarungannya berlangsung',
    percent: (share: number) => `${share}%`,
    /** One word each, under a percentage. */
    place: { distance: 'Jarak', clinch: 'Clinch', ground: 'Bawah' },
    averagePlaces: (distance: number, clinch: number, ground: number) =>
      `Rata-rata petarung: ${distance}% di jarak jauh, ${clinch}% di clinch, ${ground}% di bawah.`,
    byPosition: 'Waktu kontrol, menurut posisi',
    position: {
      halfGuard: 'Half guard',
      back: 'Punggung',
      guard: 'Guard',
      side: 'Side control',
      mount: 'Mount',
      ground: 'Posisi lain di bawah',
      clinch: 'Clinch',
    },
    positionNote: 'Menit per 15 menit bertarung. Garisnya menandai rata-rata petarung.',
    strikes: 'Di mana serangan signifikannya masuk',
    target: { head: 'Kepala', body: 'Badan', leg: 'Kaki' },
    /** `value` is a time or a percentage. */
    average: (value: string) => `Rata-rata petarung: ${value}`,
    alike: (name: string) => `Siapa yang bertarung seperti ${name}?`,
    closestStar: (name: string) => `Di antara para bintang, ${name} yang paling dekat`,
    closest: (name: string) => `${name} yang paling dekat`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a: string, b: string) => `${a} vs. ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division: string, a: number, b: number) =>
      `${division} · No. ${a} vs. No. ${b} di peringkat kami`,
    /** Under a name: "No. 3 di Kelas Ringan", "Tanpa peringkat di Kelas Ringan", "Tanpa peringkat". */
    place: (rank: number | null, division: string | null) =>
      [rank ? `No. ${rank}` : 'Tanpa peringkat', division && `di ${division}`]
        .filter(Boolean)
        .join(' '),
    compareOthers: 'Bandingkan dua petarung lain',
    favors: 'Siapa yang diunggulkan Elo kami',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name: string, elo: number) => `<sr>peluang untuk </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count: number): string =>
      count === 1 ? 'Petarung di artikel ini' : 'Para petarung di artikel ini',
    ranked: (rank: number, division: string, champion: boolean) =>
      `${champion ? 'Juara UFC. ' : ''}No. ${rank} di ${division} di peringkat kami`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: 'Rekor dan semua pertarungan',
  },
  reignList: {
    /** Column headers. */
    years: 'Tahun',
    bestElo: 'Elo terbaik',
    widestLead: 'Selisih terlebar',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: 'Perebutan gelar terakhir:',
    /** What a screen reader calls the list. */
    label: (division: string) => `${division}: semua No. 1`,
    yearCount: (years: number) => `${years} tahun`,
    points: (points: number) => `${points} poin`,
    /** A badge on three years or more as our No. 1; short. */
    era: 'Era',
    /** The years of a spell as our No. 1, in words. */
    span: (from: number, to: number) => (from === to ? String(from) : `${from} sampai ${to}`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name: string, span: string) => `Tampilkan tiap tahun ${name}, ${span}`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name: string, span: string) => `${name}, ${span}, tahun demi tahun`,
    year: 'Tahun',
    elo: 'Elo',
    lead: 'Selisih atas No. 2 kami',
    endOf: (year: number) => `Akhir ${year}`,
    noTitleFight: 'Belum ada perebutan gelar',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: 'Petarung yang sama',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: 'Memuat pertarungan',
    fighters: 'Memuat petarung',
  },
  sideBySide: {
    title: 'Perbandingan data',
    intro: (a: string, b: string) =>
      `${a} di kiri, ${b} di kanan. Hijau limau menandai angka yang lebih baik, kalau memang ada yang lebih baik.`,
    /** A fact we don't have. */
    unknown: 'Tidak diketahui',
    /** The name of a group of rows, and of its first row. */
    ourElo: 'Elo kami',
    ufcRanking: 'Peringkat UFC',
    ufcRankingHint: 'Sebagai pembanding. Tidak pernah masuk ke Elo kami.',
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'Tanpa peringkat',
    record: 'Rekor',
    proRecord: 'Rekor profesional',
    body: 'Fisik',
    bodyNote: 'Di sini tidak ada yang lebih baik atau lebih buruk',
    averageNote: 'Pertarungan UFC, Contender Series, dan Road to UFC di situs ini',
    landed: 'Serangan signifikan yang masuk per menit',
    moreIsBetter: 'Makin banyak makin baik',
    absorbed: 'Serangan signifikan yang diterima per menit',
    fewerIsBetter: 'Makin sedikit makin baik',
    accuracy: 'Serangan signifikan yang masuk',
    ofThrown: 'Dari yang dilepaskan',
    takedowns: 'Takedown per 15 menit',
    control: 'Waktu kontrol',
    ofFight: 'Dari waktu pertarungan',
  },
  sourcesBox: {
    title: 'Dari mana kami tahu',
  },
};
