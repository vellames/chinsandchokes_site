import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in Indonesian. Same shape and same rules as `en.ts`: read its header.
 *
 * Indonesian has no plural forms and no gender: a count never changes a word ("1 ronde", "3 ronde"), so
 * nothing here needs `plural`. A decimal takes a comma ("5,2"). The words fans use stay as they are:
 * "ronde", "takedown", "knockdown", "submission", "finish", "underdog", "pound for pound".
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

const points = (n: number) => `${n} poin`;
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "1", "1 dan 2", "1, 2, dan 3". */
const list = (items: readonly string[]) =>
  items.length <= 2 ? items.join(' dan ') : `${items.slice(0, -1).join(', ')}, dan ${items.at(-1)}`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'keputusan mutlak',
  decision_split: 'keputusan terbelah',
  decision_majority: 'keputusan mayoritas',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'submission',
  dq: 'diskualifikasi',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]} di ronde ${round}`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  `Para juri berbeda pendapat di ronde ${list(rounds.map(String))}.`;

const place = (rank: number) => (rank === 0 ? 'juara' : `No. ${rank}`);

const COUNT: Readonly<Record<number, string>> = {
  1: 'Satu',
  2: 'Dua',
  3: 'Tiga',
  4: 'Empat',
  5: 'Lima',
  6: 'Enam',
};

const MOVES: Readonly<Record<string, string>> = {
  joined: 'bergabung tahun itu',
  left: 'keluar tahun itu',
};

export const id: Words = {
  text: {
    /** Items of one sentence in a row: "1 dan 3", "Ana, Bia, dan Cris". */
    list,
    /** Finished sentences, one after the other. */
    sentences: (parts: readonly string[]) => parts.join(' '),
  },

  /** How a fighter stands, by the name the data gives it. */
  stance: {
    Orthodox: 'Ortodoks',
    Southpaw: 'Kidal (southpaw)',
    Switch: 'Switch',
    'Open Stance': 'Kuda-kuda terbuka',
    Sideways: 'Menyamping',
  },

  /** Weight classes and ranking lists, by the name the data gives them. */
  division: {
    Flyweight: 'Kelas Terbang',
    Bantamweight: 'Kelas Bantam',
    Featherweight: 'Kelas Bulu',
    Lightweight: 'Kelas Ringan',
    Welterweight: 'Kelas Welter',
    Middleweight: 'Kelas Menengah',
    'Light Heavyweight': 'Kelas Berat Ringan',
    Heavyweight: 'Kelas Berat',
    "Women's Strawweight": 'Kelas Jerami Wanita',
    "Women's Flyweight": 'Kelas Terbang Wanita',
    "Women's Bantamweight": 'Kelas Bantam Wanita',
    "Women's Featherweight": 'Kelas Bulu Wanita',
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": 'Pound for pound pria',
    "Women's pound for pound": 'Pound for pound wanita',
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: 'Catchweight',
    'Catch Weight': 'Catchweight',
    /** The early UFC: no weight limit. */
    'Open Weight': 'Kelas Bebas',
    'Super Heavyweight': 'Kelas Berat Super',
  },

  story: {
    /** Inside a sentence or after a name: "keputusan terbelah". */
    decision: (method: Decision) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence: "keputusan terbelah", "KO/TKO di ronde 5". */
    ending,
    /** The same as the first words of a line: "Keputusan terbelah", "KO/TKO di ronde 5". */
    endingAlone: (method: WinMethod, round: number) => capital(ending(method, round)),
    /** One line for a list of fights: "Strickland, keputusan terbelah", "Van, KO/TKO di ronde 5". */
    result: (winner: string, method: WinMethod, round: number) =>
      `${winner}, ${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: 'Imbang',
    noContest: 'No contest',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name: string, score: number, otherScore: number) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead: "Imbang, 28–28". */
    aiEven: (a: number, b: number) => `Imbang, ${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a: string, b: string) => `${a} vs. ${b}`,

    /** The title of a fight's page. `a` and `b` in the order of the bout; `winner` and `loser` when it matters. */
    headline: {
      noContest: (a: string, b: string) => `${a} vs. ${b} berakhir tanpa pemenang`,
      draw: (a: string, b: string) => `${a} vs. ${b} berakhir imbang`,
      dq: (winner: string, loser: string) => `${winner} menang atas ${loser} lewat diskualifikasi`,
      koTko: (winner: string, loser: string, round: number) =>
        `${winner} menghentikan ${loser} di ronde ${round}`,
      submission: (winner: string, loser: string, round: number) =>
        `${winner} menang submission atas ${loser} di ronde ${round}`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a: string, b: string) => `${a} vs. ${b} ditentukan oleh satu ronde`,
      split: (a: string, b: string) => `${a} vs. ${b} membelah suara juri`,
      majority: (winner: string, loser: string) =>
        `${winner} unggul tipis atas ${loser} di dua dari tiga kartu skor`,
      unanimous: (winner: string, loser: string) =>
        `${winner} mengalahkan ${loser} di ketiga kartu skor`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round: number) =>
        `Pertarungan dihentikan di ronde ${round} dan secara resmi tidak dihitung bagi kedua petarung.`,
      /**
       * A fight that was stopped. `detail` is how, as the data says it ("Punches", "Rear Naked Choke"; not
       * translated) or null; `time` is the clock of the last round, "4:32".
       */
      finish: (o: { detail: string | null; time: string; round: number; card: CardAtFinish }) => {
        const when = `${o.detail ? `${o.detail}, menit` : 'Menit'} ${o.time} ronde ${o.round}.`;
        if (o.card.kind === 'none') return when;
        if (o.card.kind === 'even')
          return `${when} Sampai saat itu, skor juri AI kami masih imbang.`;
        return `${when} Di kartu juri AI kami, ${o.card.name} unggul ${o.card.untilThen ? 'sampai saat itu, ' : ''}setelah ${o.card.rounds} ronde.`;
      },
      noScores:
        'Tidak ada catatan skor per ronde untuk pertarungan ini, jadi kami menampilkan hasil dan statistiknya.',
      unconfirmed:
        'Kami tidak bisa memastikan skor per ronde dari para juri, jadi kami hanya menampilkan hasilnya.',
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round: number, title: boolean) =>
        `Para juri sepakat di semua ronde kecuali satu. Ronde ${round} membelah mereka, ${title ? 'dan ronde itulah yang menentukan gelar' : 'dan ronde itulah yang menentukan pertarungan'}.`,
      agreed: 'Ketiga juri sepakat soal siapa yang memenangi setiap ronde.',
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: 'Selesai sebelum satu ronde penuh',
      notScored: 'Tidak dinilai juri AI kami',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round: number) => `Ronde ${round}: finish`,
      /** Every judge gave it to `name`. */
      won: (round: number, name: string) => `Ronde ${round}: ${name}`,
      split: (round: number) => `Ronde ${round}: juri terbelah`,
      /** Nobody scored it. */
      plain: (round: number) => `Ronde ${round}`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round: number, name: string) => `Ronde ${round}: ${name} di kartu kami`,
      even: (round: number) => `Ronde ${round}: imbang`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: 'Tidak ada petarung yang mendaratkan serangan signifikan.',
      sameStrikes: (landed: number) => `Keduanya mendaratkan ${landed} serangan signifikan.`,
      /** `name` landed more. */
      moreStrikes: (name: string, landed: number, otherLanded: number) =>
        `${name} mendaratkan ${landed} serangan signifikan berbanding ${otherLanded}.`,
      /** At least one of the four is there. */
      actions: (name: string, did: RoundActions) => {
        const parts = [
          did.knockdowns > 0 && `mencetak ${did.knockdowns} knockdown`,
          did.takedowns &&
            `berhasil ${did.takedowns.landed} dari ${did.takedowns.attempted} percobaan takedown`,
          did.control && `memegang kontrol selama ${did.control}`,
          did.submissions > 0 && `mencoba ${did.submissions} submission`,
        ].filter((part) => typeof part === 'string');
        return `${name} ${list(parts)}.`;
      },
      deduction: (taken: number, name: string) => `Wasit mengurangi ${points(taken)} dari ${name}.`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges: number, name: string) =>
        `${judges === 3 ? 'Ketiga juri' : `Semua ${judges} juri`} memberikan ronde ini kepada ${name}.`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides: readonly { name: string; votes: number }[], even: number) =>
        `Juri: ${[...sides.map((s) => `${s.votes} untuk ${s.name}`), ...(even > 0 ? [`${even} imbang`] : [])].join(', ')}.`,
    },

    /** What moved our AI judge in a round, as the model names it. Lower case: it goes in a list. */
    factors: {
      'head strikes': 'serangan ke kepala',
      'body strikes': 'serangan ke badan',
      'leg strikes': 'serangan ke kaki',
      knockdowns: 'knockdown',
      takedowns: 'takedown',
      'control time': 'waktu kontrol',
      'submissions and reversals': 'submission dan reversal',
      'non-significant strikes': 'serangan tidak signifikan',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        'Pukulan bersih ke kepala adalah hal yang paling mudah dilihat juri. Hitung itu dulu sebelum menghitung total pukulan.',
      'body strikes':
        'Serangan ke badan jarang disambut sorakan penonton, tapi tetap dihitung sebagai serangan efektif.',
      'leg strikes':
        'Tendangan ke kaki paling bernilai saat mengubah cara lawan bergerak. Perhatikan kuda-kudanya, bukan cuma tendangannya.',
      knockdowns:
        'Knockdown adalah tanda kerusakan paling jelas dalam satu ronde. Juri menimbang kerusakan lebih dulu daripada aktivitas.',
      takedowns:
        'Takedown dinilai dari apa yang terjadi sesudahnya. Setelah berhasil, lihat apa yang dilakukan petarung di posisi atas.',
      'control time':
        'Menahan lawan di bawah paling berarti kalau berujung pada pukulan atau ancaman submission. Itu yang dilihat juri lebih dulu.',
      'submissions and reversals':
        'Percobaan submission dihitung kalau benar-benar membahayakan lawan, walaupun lawan berhasil lolos.',
      'non-significant strikes':
        'Pukulan-pukulan kecil di clinch dan dalam pertarungan bawah ikut menumpuk kalau tidak ada hal lebih besar yang terjadi di ronde itu.',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: 'Juri AI kami tidak menilai pertarungan ini. Ia butuh statistik lengkap dan ronde lima menit dengan aturan yang berlaku sekarang.',
      /** A decision with no official round scores. */
      unconfirmed:
        'Kami tidak bisa memastikan skor resmi per ronde, jadi di sini hanya ada kartu kami.',
      /** A stopped fight: the official cards were never published. */
      notPublic:
        'Tidak ada kartu skor resmi yang dipublikasikan untuk pertarungan ini, jadi di sini hanya ada kartu kami.',
      disagreed: judgesDisagreed,
      agreed: 'Para juri sepakat soal siapa yang memenangi setiap ronde.',
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o: { points: number; name: string; round: number; included: boolean }) =>
        `Wasit mengurangi ${points(o.points)} dari ${o.name} di ronde ${o.round}${o.included ? ', dan semua kartu di sini sudah memperhitungkannya' : ''}.`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was: our Elo had `me` as the favorite, as the underdog, or neither. */
    draw: {
      favorite: (me: string) =>
        `Elo kami memperkirakan ${me} menang, jadi hasil imbang sedikit merugikan.`,
      underdog: (me: string) =>
        `Elo kami memperkirakan ${me} kalah, jadi hasil imbang sedikit membantu.`,
      even: 'Menurut Elo kami pertarungan ini berimbang, jadi hasil imbang tidak banyak mengubah angka.',
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me: string) =>
        `Elo kami memperkirakan ${me} menang, jadi kemenangan ini nilainya lebih kecil.`,
      lost: (me: string) =>
        `Elo kami memperkirakan ${me} menang, jadi kekalahan ini lebih mahal harganya.`,
    },
    favorite: {
      won: (me: string) =>
        `${me} adalah unggulan menurut Elo kami, jadi kemenangan ini nilainya sedikit lebih kecil.`,
      lost: (me: string) =>
        `${me} adalah unggulan menurut Elo kami, jadi kekalahan ini sedikit lebih mahal harganya.`,
    },
    even: 'Menurut Elo kami pertarungan ini berimbang.',
    underdog: {
      won: (me: string) =>
        `${me} adalah underdog menurut Elo kami, jadi kemenangan ini nilainya lebih besar.`,
      lost: (me: string) =>
        `${me} adalah underdog menurut Elo kami, jadi kekalahan ini sedikit lebih murah harganya.`,
    },
    clearUnderdog: {
      won: (me: string) =>
        `Elo kami memperkirakan ${me} kalah, jadi kemenangan ini nilainya jauh lebih besar.`,
      lost: (me: string) =>
        `Elo kami memperkirakan ${me} kalah, jadi kekalahan ini lebih murah harganya.`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: 'Hasil imbang nyaris tidak dihitung.',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: 'Finish dihitung lebih besar daripada keputusan juri yang ketat.',
      comeback: (winner: string) =>
        `Tanpa rangkaian serangan penutup, ${winner} tertinggal di statistik, jadi ini dihitung sebagai comeback, yang nilainya lebih kecil.`,
      clearFinish: (winner: string) =>
        `${winner} unggul di statistik dan mendapatkan finish, jenis kemenangan yang nilainya paling besar.`,
      closeFinish: (winner: string) =>
        `${winner} mendapatkan finish dalam pertarungan yang ketat di statistik, jadi nilainya lebih kecil daripada finish yang berat sebelah.`,
      oneSidedDecision:
        'Ini kemenangan keputusan juri yang berat sebelah, yang nilainya hampir sebesar finish.',
      decision: 'Keputusan juri dihitung lebih kecil daripada finish yang berat sebelah.',
      splitDecision: 'Suara juri terbelah, dan keputusan terbelah nilainya kecil.',
      closeDecision: 'Kartu skornya ketat, dan keputusan juri yang ketat nilainya lebih kecil.',
    },

    /**
     * A clear win also put the winner ahead of the loser in our ranking. `decision`: it was a unanimous
     * decision, otherwise a finish. `won`: `me` is the one who moved ahead.
     */
    passed: (o: { decision: boolean; me: string; them: string; won: boolean }) =>
      `${o.decision ? 'Para juri sepakat bulat, jadi' : 'Kemenangannya jelas, jadi'} ${o.me} juga ${o.won ? 'naik melewati' : 'turun ke bawah'} ${o.them}.`,
    newToRanking: (me: string) =>
      `${me} masih baru di peringkat kami, dan pertarungan-pertarungan awal menggerakkan angka lebih besar.`,
    /** The number moved against the result of the fight. */
    otherResults:
      'Angka ini juga bereaksi terhadap hasil lain malam itu, dan kali ini pengaruhnya lebih besar daripada pertarungan itu sendiri.',
  },

  /** Headlines the home page and a fighter's page write from the data. No full stop unless it has two sentences. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner: string, loser: string) => `${winner} baru saja melewati ${loser}`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name: string, gain: number) => `${name} naik ${points(gain)}`,
    /** Next to a leader's Elo of today. */
    atBest: 'Di angka terbaik sepanjang karier',
    belowBest: (below: number) => `${points(below)} di bawah angka terbaik sepanjang karier`,
    /**
     * Our AI judge saw another winner. `votes` of the `cards` official cards had `winner` (0 when the cards
     * we have don't say); `ours` is who our AI judge had.
     */
    disagreement: (o: { votes: number; cards: number; winner: string; ours: string }) => {
      const judges =
        o.votes === 0
          ? 'Para juri'
          : o.votes === o.cards && o.cards === 3
            ? 'Ketiga juri'
            : `${(o.votes <= 3 && COUNT[o.votes]) || o.votes} juri`;
      return `${judges} memilih ${o.winner}. Juri AI kami memilih ${o.ours}.`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (rounds: readonly number[]) =>
      `Ia menilai ronde ${list(rounds.map(String))} berbeda dari sebagian besar juri.`,
    /**
     * One round where our AI judge and most judges differed. `story` is the text about that round (from
     * `story.round`), `sure` is 50 to 100 and `barely` says it was close to a coin flip.
     */
    differentRound: (o: {
      round: number;
      story: string;
      name: string;
      sure: number;
      barely: boolean;
    }) =>
      `Ronde ${o.round} yang jadi pembeda. ${o.story} Juri AI kami memberikannya kepada ${o.name} dengan keyakinan ${o.barely ? 'hanya ' : ''}${o.sure}%.`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. `day` is "24 Okt 2026". */
    career: {
      atPeak: (active: boolean): string =>
        active ? 'Di titik tertinggi sepanjang karier' : 'Pergi di titik tertinggi kariernya',
      belowPeak: (below: number, day: string) =>
        `${points(below)} di bawah puncak yang dicapai pada ${day}`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak: number, day: string) => `Puncaknya: ${peak}, pada ${day}`,
    },
  },

  /** Who was our No. 1 of a division, year by year. "It" in the title notes is the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "3 tahun berturut-turut, 2018 sampai 2020", "1 tahun, 2021". */
    reign: (o: { years: number; from: number; to: number }) =>
      o.years === 1
        ? `1 tahun, ${o.from}`
        : `${o.years} tahun berturut-turut, ${o.from} sampai ${o.to}`,
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "the champion". */
    title: {
      none: 'Belum ada pertarungan perebutan gelar di divisi ini.',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name: string) => `Pemenang perebutan gelar terakhir saat itu adalah ${name}.`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o: {
        differed: number;
        years: number;
        who: readonly { name: string; years: readonly number[] }[];
      }) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when =
          o.differed === o.years ? 'setiap tahun' : `di ${o.differed} dari ${o.years} tahun`;
        return `Pemenang perebutan gelar terakhir adalah petarung lain ${when}: ${who}.`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year: number) =>
        `Petarung yang sama juga pemenang perebutan gelar terakhir sejak ${year}. Sebelum itu belum ada perebutan gelar.`,
      /** `years` of the spell, one or more. */
      same: (years: number): string =>
        years === 1
          ? 'Petarung yang sama juga pemenang perebutan gelar terakhir.'
          : 'Petarung yang sama juga pemenang perebutan gelar terakhir, setiap tahun.',
    },
    /**
     * The opening line of a division's page: how many fighters had an era (three years in a row or more as
     * our No. 1), then the No. 1 of the latest year and the Elo points over our No. 2 (null with no No. 2).
     */
    summary: (o: { eras: number; latest: { name: string; lead: number | null } | null }) => {
      const held =
        o.eras === 0
          ? 'Belum ada yang menjadi No. 1 kami selama tiga tahun berturut-turut.'
          : `${COUNT[o.eras] ?? o.eras} petarung pernah menjadi No. 1 kami selama tiga tahun berturut-turut atau lebih.`;
      if (!o.latest) return held;
      const ahead =
        o.latest.lead === null ? '' : `, unggul ${points(o.latest.lead)} dari No. 2 kami`;
      return `${held} No. 1 terbaru adalah ${o.latest.name}${ahead}.`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3 (1 no contest)". `record` is "12–3" or "36–19–1". */
    recordWithNoContests: (record: string, noContests: number) =>
      `${record} (${noContests} no contest)`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: 'Semua',
      title: 'Perebutan gelar',
      finishes: 'Finish',
      losses: 'Kekalahan',
    },
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day: string) => `Elo terakhir sebelum pensiun, setelah pertarungan pada ${day}`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day: string) => `Elo kami setelah pertarungan terakhir yang dihitung, pada ${day}`,
      /**
       * An active fighter. `afterLast`: the Elo right after the last fight, when today's is another (results
       * of past opponents keep moving it), else null. `unranked`: under three UFC fights.
       */
      active: (o: { through: string; afterLast: number | null; unranked: boolean }) =>
        [
          `Elo kami, dengan pertarungan sampai ${o.through}.`,
          o.afterLast !== null && `Tepat setelah pertarungan terakhir, angkanya ${o.afterLast}.`,
          o.unranked && 'Belum masuk peringkat: perlu tiga pertarungan di UFC.',
        ]
          .filter(Boolean)
          .join(' '),
    },
  },

  /** Two fighters side by side. Say who our Elo favors, never who will win. */
  matchup: {
    /** What the reader should know before trusting the chance. */
    caveats: {
      menAndWomen:
        'Pria dan wanita tidak pernah bertemu di UFC, jadi Elo kami tidak bisa membandingkan mereka.',
      unrated:
        'Elo kami butuh pertarungan yang dinilai dari keduanya, jadi tidak ada peluang yang bisa ditampilkan.',
      weights:
        'Mereka bertarung di kelas berat badan yang berbeda, dan Elo kami tidak tahu apa-apa soal ukuran badan.',
      inactive: (name: string) =>
        `${name} tidak aktif di UFC, jadi yang dipakai adalah Elo setelah pertarungan terakhir yang dihitung.`,
      newcomer: (name: string) =>
        `${name} masih baru di peringkat kami, jadi angkanya masih bisa banyak berubah.`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a: string, b: string) => `${a} dan ${b}, berdampingan`,
      tooClose: 'Elo kami tidak bisa memisahkan keduanya',
      clearFavorite: (name: string) => `${name} unggulan yang jelas`,
      edge: (name: string) => `${name} sedikit diunggulkan`,
    },
    sameElo: 'Elo mereka sama, jadi peluang keduanya seimbang.',
    /**
     * What the chance means. `ahead` has `apart` Elo points more; `share` is the chance of the one ahead,
     * 50 to 100; `coinFlip`: the two chances are almost the same.
     */
    chance: (o: { ahead: string; apart: number; share: number; coinFlip: boolean }) =>
      [
        `${o.ahead} unggul ${o.apart} poin Elo.`,
        `Dari 100 pertarungan antara dua petarung dengan selisih sebesar ini, Elo kami memperkirakan yang unggul menang sekitar ${o.share} kali.`,
        ...(o.coinFlip ? ['Itu nyaris seperti lempar koin.'] : []),
      ].join(' '),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: 'Tanpa peringkat',
      notRankedLabel: 'di 15 besar versi UFC sendiri',
      champion: 'Juara',
      /** A place from 1 to 15. */
      place: (rank: number) => `No. ${rank}`,
      /**
       * Where the value holds. `division` only when it isn't the fighter's division by our count; `others`
       * are the other divisions the UFC ranks the fighter in (rank 0 is the champion).
       */
      label: (o: {
        division: string | null;
        others: readonly { rank: number; division: string }[];
      }) =>
        [
          `${o.division ? `di ${o.division}, ` : ''}di peringkat versi UFC sendiri`,
          ...o.others.map((other) => `${place(other.rank)} di ${other.division}`),
        ].join(', '),
    },
    /** The same place where the row already says "UFC": "Juara", "No. 2", "No. 1 di Kelas Berat Ringan". */
    officialPlace: (o: { rank: number; division: string | null }) =>
      `${o.rank === 0 ? 'Juara' : `No. ${o.rank}`}${o.division ? ` di ${o.division}` : ''}`,
    /** In one line: "juara UFC", "No. 2 UFC", "No. 1 UFC di Kelas Berat Ringan". Rank 0 is the champion. */
    officialLine: (o: { rank: number; division: string | null }) =>
      `${capital(place(o.rank))} UFC${o.division ? ` di ${o.division}` : ''}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name: string, move) => `${name} (${MOVES[move] ?? `${move}, tahun itu`})`,
    /** How long a stay lasted. */
    years: {
      span: (from: number, to: number) => `${from} sampai ${to}`,
      /** Still there. */
      since: (year: number) => `Sejak ${year}`,
      /** We know when it started, not if it goes on. */
      joined: (year: number) => `Bergabung pada ${year}`,
      until: (year: number) => `Sampai ${year}`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year: number) => `Di sana pada ${year}`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: 'Volume',
      defense: 'Pertahanan',
      accuracy: 'Akurasi',
      takedowns: 'Takedown',
      control: 'Kontrol',
      age: 'Usia',
      reach: 'Jangkauan',
    },
    /** An average with one decimal, with the comma Indonesian uses: "5,2". */
    rate: (value: number) => value.toFixed(1).replace('.', ','),
    /** 0 to 1 as a whole percentage: "45%". */
    share: (value: number) => `${Math.round(100 * value)}%`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a: string, b: string) => `${a} vs. ${b}`,
    /** The distance in age, always four or more. */
    years: (years: number) => `${years} tahun`,
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches: number) => `${inches} inci`,
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. The
     * numbers come written with `rate` or `share`.
     */
    volume: (one: string, n: string, two: string, m: string) =>
      `${one} mendaratkan ${n} serangan signifikan per menit, ${two} ${m}.`,
    defense: (one: string, n: string, two: string, m: string) =>
      `${one} menerima ${n} serangan signifikan per menit, ${two} ${m}.`,
    accuracy: (one: string, n: string, two: string, m: string) =>
      `${one} mendaratkan ${n} dari serangan signifikan yang dilepaskan, ${two} ${m}.`,
    takedowns: (one: string, n: string, two: string, m: string) =>
      `${one} mendaratkan ${n} takedown per 15 menit, ${two} ${m}.`,
    control: (one: string, n: string, two: string, m: string) =>
      `${one} memegang kontrol selama ${n} dari waktu pertarungan, ${two} ${m}.`,
    /** Years of birth, as "1990". */
    born: (a: string, yearA: string, b: string, yearB: string) =>
      `${a} lahir pada ${yearA}, ${b} pada ${yearB}.`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer: string, inches: number, shorter: string, otherInches: number) =>
      `${longer} punya jangkauan ${inches}″, ${shorter} ${otherInches}″.`,
  },
};
