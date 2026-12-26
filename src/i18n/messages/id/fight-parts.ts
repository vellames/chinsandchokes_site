import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('id-ID');
const list = (items: readonly string[]) => items.join(', ');

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: 'Elo kami',
    ourAiJudge: 'Juri AI kami',
    latestFights: 'Pertarungan terakhir',
    round: (round: number) => `Ronde ${round}`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round: number) => `R${round}`,
    percent: (value: number) => `${value}%`,
    /** A fighter's place in our ranking of a division: "No. 3 di Kelas Ringan". */
    rankAt: (rank: number, division: string) => `No. ${rank} di ${division}`,
    /** A part of a whole: "3 dari 7" takedowns, "1:20 dari 5:00" on the ground. */
    of: (part: number | string, whole: number | string) => `${part} dari ${whole}`,
    /** The link that opens the rest of a list. */
    showOther: (count: number) => `Tampilkan ${count} lainnya`,
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Submission',
      decision: 'Keputusan juri',
      dq: 'Diskualifikasi',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: 'Serangan ke kepala',
      body: 'Serangan ke badan',
      leg: 'Serangan ke kaki',
      takedowns: 'Takedown',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division: string) => `Peringkat lengkap ${division}`,
    all: 'Semua',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (points: number) => `No. 1 unggul <b>${points}</b>`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: 'Pertarungan',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: 'Juri',
  },
  eventList: {
    byYear: 'Ajang per tahun',
  },
  fightElo: {
    title: 'Pengaruhnya pada Elo kami',
    /** `<link>` wraps the words that link to the page about the method. */
    intro:
      'Hasil yang mengejutkan menggerakkan angka lebih besar, begitu juga kemenangan yang jelas. <link>Cara kerjanya</link>',
    /** The Elo before and after the fight. */
    fromTo: (before: number, after: number) => `${before} menjadi ${after}`,
    wholeNight:
      'Ada lebih dari satu pertarungan malam itu, jadi ini perubahan untuk sepanjang malam itu.',
  },
  fightList: {
    /** The top line of a fight: "Gelar Kelas Ringan. Submission di ronde 2". `how` already starts with a capital. */
    heading: (division: string, isTitle: boolean, how: string) =>
      `${isTitle ? 'Gelar ' : ''}${division}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event: string, day: string) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card: string) => `Juri AI kami: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: 'Pemenang berbeda',
  },
  fightResults: {
    official: 'Hasil resmi',
    wins: (name: string) => `${name} menang`,
    /** How it ended, with the judges' totals when there are any: "Keputusan mutlak: 30–27, 29–28, 29–28". */
    ended: (how: string, totals: string | null) => (totals ? `${how}: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: 'Juri AI kami saat pertarungan berakhir',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent: number, close: boolean) =>
      `Ronde paling ketat: ${close ? 'hanya ' : ''}${percent}% yakin`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name: string, percent: number, judgesHad: string | null) =>
      `${name}, ${percent}% yakin${judgesHad ? `. Sebagian besar juri memilih ${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'Statistik',
    significant: 'Serangan signifikan',
    knockdowns: 'Knockdown',
    submissionAttempts: 'Percobaan submission',
    control: 'Waktu kontrol',
    groundTime: 'Waktu pertarungan bawah',
  },
  groupIndex: {
    intro: 'Dengan jumlah petarungnya di situs ini.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'Semua negara',
    allTeams: 'Semua tim',
    /** A big value: the place in our table of countries or teams. */
    place: (place: number) => `No. ${place}`,
    /** The label under the place: "No. 3" + "negara hari ini, dengan 40 poin". */
    countryToday: (points: number) => `negara hari ini, dengan ${points} poin`,
    teamToday: (points: number) => `tim hari ini, dengan ${points} poin`,
    /** The label under a percentage. */
    fightsWon: 'pertarungan dimenangi',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws: boolean) => `menang dan kalah${draws ? ', imbang di akhir' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'dalam perebutan gelar',
    /** The label under a number of fighters. */
    inTop: (top: number) => `di ${top} besar kami di sebuah divisi`,
    amongBest: (men: number, women: number) =>
      `di antara ${men} pria dan ${women} wanita terbaik sepanjang masa`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: (): string => 'petarung di situs ini',
    recordNote:
      'Rekor ini hanya menghitung pertarungan saat kami tahu petarungnya berlatih di sini. Angka lainnya memakai tim terakhir yang tercatat untuk tiap petarung.',
    noRecordNote:
      'Kami tidak tahu pada tahun-tahun mana para petarung berlatih di sini, jadi tidak ada rekor. Daftarnya memakai tim terakhir yang tercatat untuk tiap petarung.',
    rankedToday: 'Masuk peringkat hari ini',
    /** `name` is the country or the team. */
    nobodyRanked: (name: string) => `Saat ini tidak ada petarung dari ${name} di peringkat kami.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through: string | null) =>
      `Petarung UFC aktif menurut Elo kami${through ? `, dengan pertarungan sampai ${through}` : ''}.`,
    bestEver: 'Terbaik sepanjang masa',
    everyone: 'Semua yang tercatat di sini',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team: boolean) =>
      `Menurut Elo tertinggi yang dicapai tiap petarung tepat setelah sebuah pertarungan. Semua dihitung, aktif atau tidak${team ? ', juga kalau malam itu terjadi sebelum atau sesudah masa di sasana ini' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count: number) => `Pria <count>(${number(count)})</count>`,
    women: (count: number) => `Wanita <count>(${number(count)})</count>`,
    showTop: (count: number) => `Tampilkan ${count} teratas`,
    showAll: (count: number) => `Tampilkan semua ${count}`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event: string, day: string) => `Setelah ${event}, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name: string) => `${name}, dari yang terbaru`,
    none: 'Tidak ada pertarungan yang tercatat.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name: string) => `Mengalahkan ${name}`,
      loss: (name: string) => `Kalah dari ${name}`,
      draw: (name: string) => `Imbang dengan ${name}`,
      no_contest: (name: string) => `No contest dengan ${name}`,
    },
    /** A badge on a title fight. */
    title: 'Gelar',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: 'Peringkat kami',
    ufcRanking: 'Peringkat UFC',
    lastFight: 'Pertarungan terakhir',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: 'Pertarungan terakhir, 3 tahun terakhir',
    notInTop: 'Di luar 15 besar UFC',
  },
  roundPanel: {
    control: 'Kontrol',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name: string | null, percent: number, factors: readonly string[]) =>
      `Juri AI kami ${name ? `memberikannya kepada <b>${name}</b>` : 'tidak memberikannya kepada <b>siapa pun</b>'} dengan keyakinan ${percent}%.${factors.length > 0 ? ` Yang paling memengaruhinya: ${list(factors)}.` : ''}`,
    cutShort: 'Juri hanya menilai ronde yang selesai, jadi ronde ini tidak punya skor.',
    notScored:
      'Juri AI kami tidak menilai ronde ini. Ia butuh statistik lengkap dan ronde lima menit dengan aturan yang berlaku sekarang.',
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name: string) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Percobaan takedown, menit demi menit',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Berhasil',
    stopped: 'Digagalkan',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed: number, tried: number) => `Berhasil ${landed} dari ${tried}`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'Tidak mencoba',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time: string) => `Pertarungan berakhir pada ${time}`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time: string, name: string, landed: boolean) =>
      `${time} ${name}, ${landed ? 'berhasil' : 'digagalkan'}`,
    /** The same for screen readers. */
    attempt: (time: string, name: string, landed: boolean) =>
      `${time}: ${name}, ${landed ? 'berhasil' : 'digagalkan'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: 'Imbang',
    /** Column header: the name of the judge. */
    judge: 'Juri',
    total: 'Total',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'Seberapa yakin',
  },
  teamFights: {
    title: 'Bagaimana pertarungan-pertarungannya berjalan',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total: number, first: string, last: string, team: string) =>
      `${number(total)} pertarungan dari ${first} sampai ${last}, hanya yang kami tahu petarungnya berlatih di ${team}.`,
    howTheyEnded: 'Bagaimana berakhirnya',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: 'Cara',
    won: 'Menang',
    lost: 'Kalah',
    runsHigh:
      'Kami tidak tahu timnya di setiap pertarungan, dan kami lebih sering tahu untuk petarung terkenal, yang menang sedikit lebih banyak. Jadi angka-angka ini sedikit terlalu tinggi. Petarung yang berlatih di dua sasana dihitung untuk keduanya.',
    biggestWins: 'Kemenangan terbesar',
    byOpponentElo: 'Menurut Elo lawan pada malam itu.',
    whoWonMost: 'Siapa yang paling banyak menang di sini',
    whileHere: (team: string) =>
      `Menang dan kalah selama berlatih di ${team}, bukan sepanjang karier.`,
    showMore: (count: number) => `Tampilkan ${count} lagi`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter: string, opponent: string) => `<b>${fighter}</b> mengalahkan ${opponent}`,
      loss: (fighter: string, opponent: string) => `<b>${fighter}</b> kalah dari ${opponent}`,
      draw: (fighter: string, opponent: string) => `<b>${fighter}</b> imbang dengan ${opponent}`,
      no_contest: (fighter: string, opponent: string) => `<b>${fighter}</b> vs. ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how: string, event: string, isTitle: boolean, day: string) =>
      `${how}. ${event}${isTitle ? ' (perebutan gelar)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'Tim dari tahun ke tahun',
    intro:
      'Sasana yang tahunnya kami ketahui. Seorang petarung bisa berlatih di lebih dari satu sasana pada waktu yang sama.',
    /** The tooltip of a bar: the gym and its years ("Sejak 2019", "2012 sampai 2015"). */
    stay: (gym: string, years: string) => `${gym}, ${years}`,
    alsoListed: (gyms: readonly string[]) => `Juga tercatat, tanpa tahun: ${list(gyms)}.`,
  },
};
