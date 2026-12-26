import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in Turkish. Same shape as `en.ts`; read its header first.
 *
 * A name arrives as it is and Turkish case suffixes follow vowel harmony, which can't be guessed for a
 * foreign name. So a name never takes a suffix: it is the subject, or it stands before a postposition
 * ("Yan karşısında", "Yan için", "Yan ile"). A noun after a number stays singular ("3 puan"), so nothing
 * here needs plural forms. A percentage has its sign in front ("%57") and a decimal has a comma ("5,2").
 * A division arrives with capitals ("Hafif Sıklet") and keeps them inside a sentence.
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

const points = (n: number) => `${n} puan`;
const capital = (text: string) => text.charAt(0).toLocaleUpperCase('tr') + text.slice(1);

/** "1", "1 ve 2", "1, 2 ve 3". */
const list = (items: readonly string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} ve ${items.at(-1)}`;

/** "Hafif Sıklette"; a list or a name the table doesn't have gets a word that can take the suffix. */
const inDivision = (division: string) => {
  if (division.endsWith('Sıklet')) return `${division}te`;
  return /pound for pound$/i.test(division) ? `${division} listesinde` : `${division} sıkletinde`;
};

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'oybirliğiyle karar',
  decision_split: 'bölünmüş karar',
  decision_majority: 'çoğunluk kararı',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'submission',
  dq: 'diskalifiye',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${round}. rauntta ${FINISHES[method]}`
    : DECISIONS[method];

/** "Hakemler 2. rauntta ayrı düştü.", "Hakemler 1 ve 3. rauntlarda ayrı düştü." */
const judgesDisagreed = (rounds: readonly number[]) =>
  `Hakemler ${list(rounds.map(String))}. ${rounds.length === 1 ? 'rauntta' : 'rauntlarda'} ayrı düştü.`;

/** The UFC's own place: rank 0 is the champion. */
const place = (rank: number) => (rank === 0 ? 'şampiyon' : `${rank} numara`);

const COUNT: Readonly<Record<number, string>> = {
  1: 'Bir',
  2: 'İki',
  3: 'Üç',
  4: 'Dört',
  5: 'Beş',
  6: 'Altı',
};

export const tr: Words = {
  text: {
    /** Items of one sentence in a row: "1 ve 3", "Ana, Bia ve Cris". */
    list,
    /** Finished sentences, one after the other (no space between them in Japanese or Chinese). */
    sentences: (parts: readonly string[]) => parts.join(' '),
  },

  /** How a fighter stands, by the name the data gives it. */
  stance: {
    Orthodox: 'Ortodoks',
    Southpaw: 'Solak',
    Switch: 'Switch',
    'Open Stance': 'Açık duruş',
    Sideways: 'Yan duruş',
  },

  /** Weight classes and ranking lists, by the name the data gives them. */
  division: {
    Flyweight: 'Sinek Sıklet',
    Bantamweight: 'Horoz Sıklet',
    Featherweight: 'Tüy Sıklet',
    Lightweight: 'Hafif Sıklet',
    Welterweight: 'Yarı Orta Sıklet',
    Middleweight: 'Orta Sıklet',
    'Light Heavyweight': 'Hafif Ağır Sıklet',
    Heavyweight: 'Ağır Sıklet',
    "Women's Strawweight": 'Kadınlar Saman Sıklet',
    "Women's Flyweight": 'Kadınlar Sinek Sıklet',
    "Women's Bantamweight": 'Kadınlar Horoz Sıklet',
    "Women's Featherweight": 'Kadınlar Tüy Sıklet',
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": 'Erkekler pound for pound',
    "Women's pound for pound": 'Kadınlar pound for pound',
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: 'Catchweight',
    'Catch Weight': 'Catchweight',
    /** The early UFC: no weight limit. */
    'Open Weight': 'Açık Sıklet',
    'Super Heavyweight': 'Süper Ağır Sıklet',
  },

  story: {
    /** Inside a sentence or after a name: "bölünmüş karar". */
    decision: (method: Decision) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence: "bölünmüş karar", "5. rauntta KO/TKO". */
    ending,
    /** The same as the first words of a line: "Bölünmüş karar", "5. rauntta KO/TKO". */
    endingAlone: (method: WinMethod, round: number) => capital(ending(method, round)),
    /** One line for a list of fights: "Strickland, bölünmüş karar", "Van, 5. rauntta KO/TKO". */
    result: (winner: string, method: WinMethod, round: number) =>
      `${winner}, ${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: 'Beraberlik',
    noContest: 'Sonuçsuz',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name: string, score: number, otherScore: number) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead: "Berabere, 28–28". */
    aiEven: (a: number, b: number) => `Berabere, ${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a: string, b: string) => `${a} vs. ${b}`,

    /** The title of a fight's page. `a` and `b` in the order of the bout; `winner` and `loser` when it matters. */
    headline: {
      noContest: (a: string, b: string) => `${a} vs. ${b} kazanansız bitti`,
      draw: (a: string, b: string) => `${a} vs. ${b} berabere bitti`,
      dq: (winner: string, loser: string) =>
        `${winner}, ${loser} karşısında diskalifiyeyle kazandı`,
      koTko: (winner: string, loser: string, round: number) =>
        `${winner}, ${loser} karşısında dövüşü ${round}. rauntta bitirdi`,
      submission: (winner: string, loser: string, round: number) =>
        `${winner}, ${loser} karşısında ${round}. rauntta submission ile kazandı`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a: string, b: string) => `${a} vs. ${b}: her şey tek bir raunda kaldı`,
      split: (a: string, b: string) => `${a} vs. ${b} hakemleri böldü`,
      majority: (winner: string, loser: string) =>
        `${winner}, ${loser} karşısında üç kartın ikisinde öne geçti`,
      unanimous: (winner: string, loser: string) =>
        `${winner}, ${loser} karşısında üç kartta da kazandı`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round: number) =>
        `Dövüş ${round}. rauntta durduruldu ve resmî olarak iki dövüşçü için de sayılmıyor.`,
      /**
       * A fight that was stopped. `detail` is how, as the data says it ("Punches", "Rear Naked Choke"; not
       * translated) or null; `time` is the clock of the last round, "4:32".
       */
      finish: (o: { detail: string | null; time: string; round: number; card: CardAtFinish }) => {
        const when = `${o.detail ? `${o.detail}, ` : ''}${o.round}. raunt, ${o.time}.`;
        if (o.card.kind === 'none') return when;
        if (o.card.kind === 'even')
          return `${when} Yapay zekâ hakemimize göre o ana kadar durum berabereydi.`;
        return `${when} Yapay zekâ hakemimize göre ${o.card.rounds} raunt sonunda ${o.card.untilThen ? 'o ana kadar ' : ''}önde olan: ${o.card.name}.`;
      },
      noScores:
        'Bu dövüş için kayıtlı raunt puanı yok; bu yüzden sonucu ve istatistikleri gösteriyoruz.',
      unconfirmed:
        'Hakemlerin raunt puanlarını doğrulayamadık, bu yüzden yalnızca sonucu gösteriyoruz.',
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round: number, title: boolean) =>
        `Hakemler biri dışında bütün rauntlarda aynı fikirdeydi. ${round}. raunt onları böldü ve ${title ? 'kemerin' : 'dövüşün'} kaderini belirledi.`,
      agreed: 'Üç hakem de her raundu kimin kazandığı konusunda aynı fikirdeydi.',
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: 'Tam bir raunt dolmadan bitti',
      notScored: 'Yapay zekâ hakemimiz puanlamadı',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round: number) => `${round}. raunt: bitiriş`,
      /** Every judge gave it to `name`. */
      won: (round: number, name: string) => `${round}. raunt: ${name}`,
      split: (round: number) => `${round}. raunt: hakemler bölündü`,
      /** Nobody scored it. */
      plain: (round: number) => `${round}. raunt`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round: number, name: string) => `${round}. raunt: kartımızda ${name}`,
      even: (round: number) => `${round}. raunt: berabere`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: 'İki dövüşçü de önemli vuruş isabet ettiremedi.',
      sameStrikes: (landed: number) => `İkisi de ${landed} önemli vuruş isabet ettirdi.`,
      /** `name` landed more. */
      moreStrikes: (name: string, landed: number, otherLanded: number) =>
        `${name} ${landed} önemli vuruş isabet ettirdi, rakibi ${otherLanded}.`,
      /** At least one of the four is there. */
      actions: (name: string, did: RoundActions) => {
        const parts = [
          did.knockdowns > 0 && `${did.knockdowns} knockdown yaptı`,
          did.takedowns &&
            `${did.takedowns.attempted} takedown denemesinden ${did.takedowns.landed} tanesini tutturdu`,
          did.control && `${did.control} boyunca kontrolü elinde tuttu`,
          did.submissions > 0 && `${did.submissions} submission denedi`,
        ].filter((part) => typeof part === 'string');
        return `${name} ${list(parts)}.`;
      },
      deduction: (taken: number, name: string) =>
        `Orta hakem ${name} hanesinden ${points(taken)} sildi.`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges: number, name: string) =>
        `${judges === 3 ? 'Üç hakemin de' : `${judges} hakemin hepsinin`} kartında raundun sahibi ${name}.`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides: readonly { name: string; votes: number }[], even: number) =>
        `Hakemler: ${[...sides.map((s) => `${s.name} için ${s.votes}`), ...(even > 0 ? [`${even} berabere`] : [])].join(', ')}.`,
    },

    /** What moved our AI judge in a round, as the model names it. Lower case: it goes in a list. */
    factors: {
      'head strikes': 'kafaya vuruşlar',
      'body strikes': 'gövdeye vuruşlar',
      'leg strikes': 'bacağa vuruşlar',
      knockdowns: 'knockdownlar',
      takedowns: 'takedownlar',
      'control time': 'kontrol süresi',
      'submissions and reversals': 'submissionlar ve pozisyon çevirmeler',
      'non-significant strikes': 'önemli sayılmayan vuruşlar',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        'Kafaya giden temiz vuruşlar, bir hakemin en kolay gördüğü şeydir. Toplam yumruğu saymadan önce onları say.',
      'body strikes':
        'Gövdeye vuruşlar seyirciden daha az ses alır, ama onlar da etkili vuruş olarak puan getirir.',
      'leg strikes':
        'Bacak tekmeleri en çok, rakibin hareketini değiştirdiğinde puan getirir. Yalnızca tekmeye değil, duruşa bak.',
      knockdowns:
        'Knockdown, bir raunttaki en net hasar işaretidir. Hakemler hasarı aktiviteden önce tartar.',
      takedowns:
        'Bir takedown, neye yol açtığına göre puan getirir. Tuttuktan sonra üstteki dövüşçünün pozisyonla ne yaptığını sor.',
      'control time':
        'Birini yerde tutmak en çok, vuruşlara ya da submission tehdidine yol açtığında önemlidir. Hakemler önce buna bakar.',
      'submissions and reversals':
        'Bir submission denemesi, rakip kurtulsa bile onu gerçekten tehlikeye soktuğunda sayılır.',
      'non-significant strikes':
        'Rauntta daha büyük bir şey olmadığında, klinçteki ve yerdeki küçük vuruşlar birikir.',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: 'Yapay zekâ hakemimiz bu dövüşü puanlamadı. Eksiksiz istatistiklere ve bugünün kurallarıyla beş dakikalık rauntlara ihtiyacı var.',
      /** A decision with no official round scores. */
      unconfirmed:
        'Resmî raunt puanlarını doğrulayamadık, bu yüzden burada yalnızca bizim kartımız var.',
      /** A stopped fight: the official cards were never published. */
      notPublic:
        'Bu dövüş için kamuya açık resmî bir kart yok, bu yüzden burada yalnızca bizimki var.',
      disagreed: judgesDisagreed,
      agreed: 'Hakemler her raundu kimin kazandığı konusunda aynı fikirdeydi.',
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o: { points: number; name: string; round: number; included: boolean }) =>
        `Orta hakem ${o.round}. rauntta ${o.name} hanesinden ${o.points === 1 ? 'bir' : o.points} puan sildi${o.included ? '; buradaki bütün kartlar bunu içeriyor' : ''}.`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was: our Elo had `me` as the favorite, as the underdog, or neither. */
    draw: {
      favorite: (me: string) =>
        `Elo'muz ${me} için galibiyet bekliyordu, bu yüzden beraberlik biraz puan götürüyor.`,
      underdog: (me: string) =>
        `Elo'muz ${me} için mağlubiyet bekliyordu, bu yüzden beraberlik biraz puan getiriyor.`,
      even: "Elo'muz bunu başa baş bir dövüş olarak görüyordu, bu yüzden beraberlik pek bir şey değiştirmiyor.",
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me: string) =>
        `Elo'muz ${me} için galibiyet bekliyordu, bu yüzden galibiyet daha az puan etti.`,
      lost: (me: string) =>
        `Elo'muz ${me} için galibiyet bekliyordu, bu yüzden mağlubiyet daha pahalıya patladı.`,
    },
    favorite: {
      won: (me: string) =>
        `Elo'muza göre favori ${me} idi, bu yüzden galibiyet biraz daha az puan etti.`,
      lost: (me: string) =>
        `Elo'muza göre favori ${me} idi, bu yüzden mağlubiyet biraz daha pahalıya patladı.`,
    },
    even: "Elo'muz bunu başa baş bir dövüş olarak görüyordu.",
    underdog: {
      won: (me: string) =>
        `Elo'muza göre ${me} favori değildi, bu yüzden galibiyet daha çok puan etti.`,
      lost: (me: string) =>
        `Elo'muza göre ${me} favori değildi, bu yüzden mağlubiyet biraz daha az puan götürdü.`,
    },
    clearUnderdog: {
      won: (me: string) =>
        `Elo'muz ${me} için mağlubiyet bekliyordu, bu yüzden galibiyet çok daha fazla puan etti.`,
      lost: (me: string) =>
        `Elo'muz ${me} için mağlubiyet bekliyordu, bu yüzden mağlubiyet daha az puan götürdü.`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: 'Beraberlik neredeyse hiç sayılmaz.',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: 'Bir bitiriş, yakın bir karardan daha çok sayılır.',
      comeback: (winner: string) =>
        `Bitiriş anı sayılmazsa ${winner} istatistiklerde gerideydi; bu yüzden geri dönüş olarak sayıldı, o da daha az eder.`,
      clearFinish: (winner: string) =>
        `${winner} istatistiklerde öndeydi ve dövüşü bitirdi: en çok sayılan galibiyet türü.`,
      closeFinish: (winner: string) =>
        `${winner}, istatistiklerde yakın giden bir dövüşü bitirdi; bu yüzden tek taraflı bir dövüşteki bitirişten daha az sayıldı.`,
      oneSidedDecision: 'Tek taraflı bir karardı; bu da neredeyse bir bitiriş kadar sayılır.',
      decision: 'Bir karar, tek taraflı bir bitirişten daha az sayılır.',
      splitDecision: 'Hakemler bölündü ve bölünmüş karar az sayılır.',
      closeDecision: 'Puan kartları yakındı ve yakın bir karar daha az sayılır.',
    },

    /**
     * A clear win also put the winner ahead of the loser in our ranking. `decision`: it was a unanimous
     * decision, otherwise a finish. `won`: `me` is the one who moved ahead.
     */
    passed: (o: { decision: boolean; me: string; them: string; won: boolean }) =>
      `${o.decision ? 'Hakemler oybirliğiyle karar verdi' : 'Galibiyet netti'}; bu yüzden sıralamada da ${
        o.won
          ? `öne geçen ${o.me}, geride kalan ${o.them} oldu`
          : `geride kalan ${o.me}, öne geçen ${o.them} oldu`
      }.`,
    newToRanking: (me: string) =>
      `${me} sıralamamızda yeniydi ve ilk dövüşler sayıyı daha çok oynatır.`,
    /** The number moved against the result of the fight. */
    otherResults:
      'Sayı o gecenin diğer sonuçlarına da tepki verir ve bu sefer onlar dövüşün kendisinden ağır bastı.',
  },

  /** Headlines the home page and a fighter's page write from the data. No full stop unless it has two sentences. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner: string, loser: string) => `${winner} öne geçti, ${loser} geride kaldı`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name: string, gain: number) => `${name} ${points(gain)} kazandı`,
    /** Next to a leader's Elo of today. */
    atBest: 'Kariyerinin en iyi sayısında',
    belowBest: (below: number) => `Kariyerinin en iyi sayısının ${points(below)} altında`,
    /**
     * Our AI judge saw another winner. `votes` of the `cards` official cards had `winner` (0 when the cards
     * we have don't say); `ours` is who our AI judge had.
     */
    disagreement: (o: { votes: number; cards: number; winner: string; ours: string }) => {
      const judges =
        o.votes === 0
          ? 'Hakemler'
          : o.votes === o.cards && o.cards === 3
            ? 'Üç hakem de'
            : `${(o.votes <= 3 && COUNT[o.votes]) || o.votes} hakem`;
      return `${judges} ${o.winner} dedi. Yapay zekâ hakemimiz ${o.ours} dedi.`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (rounds: readonly number[]) =>
      `${list(rounds.map(String))}. rauntları hakemlerin çoğundan farklı gördü.`,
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
      `Farkı ${o.round}. raunt yarattı. ${o.story} Yapay zekâ hakemimize göre raundu alan ${o.name}; ${o.barely ? 'yalnızca ' : ''}%${o.sure} emindi.`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. `day` is "Oct 24, 2026". */
    career: {
      atPeak: (active: boolean): string =>
        active ? 'Kariyerinin en yüksek noktasında' : 'Kariyerinin en yüksek noktasında bıraktı',
      belowPeak: (below: number, day: string) =>
        `${day} tarihindeki zirvenin ${points(below)} altında`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak: number, day: string) => `Zirve: ${peak}, ${day}`,
    },
  },

  /** Who was our No. 1 of a division, year by year. The title notes are about the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "üst üste 3 yıl, 2018–2020", "1 yıl, 2021". */
    reign: (o: { years: number; from: number; to: number }) =>
      o.years === 1 ? `1 yıl, ${o.from}` : `üst üste ${o.years} yıl, ${o.from}–${o.to}`,
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "the champion". */
    title: {
      none: 'Sıklette henüz kemer maçı yok.',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name: string) => `Son kemer maçını kazanan ${name} idi.`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o: {
        differed: number;
        years: number;
        who: readonly { name: string; years: readonly number[] }[];
      }) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when =
          o.differed === o.years ? 'her yıl' : `${o.years} yılın ${o.differed} tanesinde`;
        return `Son kemer maçını ${when} başka biri kazanmıştı: ${who}.`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year: number) =>
        `${year} yılından itibaren son kemer maçını da aynı dövüşçü kazanmıştı. Ondan önce kemer maçı yok.`,
      /** `years` of the spell, one or more. */
      same: (years: number): string =>
        years === 1
          ? 'Son kemer maçını da aynı dövüşçü kazanmıştı.'
          : 'Son kemer maçını da her yıl aynı dövüşçü kazanmıştı.',
    },
    /**
     * The opening line of a division's page: how many fighters had an era (three years in a row or more as
     * our No. 1), then the No. 1 of the latest year and the Elo points over our No. 2 (null with no No. 2).
     */
    summary: (o: { eras: number; latest: { name: string; lead: number | null } | null }) => {
      const held =
        o.eras === 0
          ? 'Henüz kimse üst üste üç yıl 1 numaramız olmadı.'
          : `${COUNT[o.eras] ?? o.eras} dövüşçü üst üste üç yıl ya da daha uzun süre 1 numaramız oldu.`;
      if (!o.latest) return held;
      const ahead = o.latest.lead === null ? '' : `, 2 numaramızın ${points(o.latest.lead)} önünde`;
      return `${held} Son 1 numara ${o.latest.name}${ahead}.`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3 (1 sonuçsuz)". `record` is "12–3" or "36–19–1". */
    recordWithNoContests: (record: string, noContests: number) =>
      `${record} (${noContests} sonuçsuz)`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: 'Tümü',
      title: 'Kemer maçları',
      finishes: 'Bitirişler',
      losses: 'Mağlubiyetler',
    },
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day: string) =>
        `Emekli olmadan önceki son Elo; ${day} tarihindeki dövüşün ardından`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day: string) => `Sayılan son dövüşün ardından Elo'muz; ${day}`,
      /**
       * An active fighter. `afterLast`: the Elo right after the last fight, when today's is another (results
       * of past opponents keep moving it), else null. `unranked`: under three UFC fights.
       */
      active: (o: { through: string; afterLast: number | null; unranked: boolean }) =>
        [
          `Elo'muz; ${o.through} tarihine kadarki dövüşler.`,
          o.afterLast !== null && `Son dövüşün hemen ardından ${o.afterLast} idi.`,
          o.unranked && 'Henüz sıralamada değil: bunun için üç UFC dövüşü gerekir.',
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
        "UFC'de erkekler ve kadınlar hiç karşılaşmaz; bu yüzden Elo'muz onları karşılaştıramaz.",
      unrated:
        "Elo'muzun ikisinden de puanlanmış bir dövüşe ihtiyacı var; bu yüzden gösterilecek bir şans yok.",
      weights: "Farklı sıkletlerde dövüşüyorlar ve Elo'muz cüsse hakkında hiçbir şey bilmiyor.",
      inactive: (name: string) =>
        `${name} UFC'de aktif değil; bu yüzden burada sayılan son dövüşün ardından gelen Elo kullanılıyor.`,
      newcomer: (name: string) =>
        `${name} sıralamamızda yeni; bu yüzden sayı hâlâ çok oynayabilir.`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a: string, b: string) => `${a} ve ${b}, yan yana`,
      tooClose: "Elo'muz ikisini ayıramıyor",
      clearFavorite: (name: string) => `Elo'muza göre net favori ${name}`,
      edge: (name: string) => `Elo'muza göre ${name} bir adım önde`,
    },
    sameElo: 'Elo puanları aynı, bu yüzden ikisinin de şansı eşit.',
    /**
     * What the chance means. `ahead` has `apart` Elo points more; `share` is the chance of the one ahead,
     * 50 to 100; `coinFlip`: the two chances are almost the same.
     */
    chance: (o: { ahead: string; apart: number; share: number; coinFlip: boolean }) =>
      [
        `${o.ahead} ${o.apart} Elo puanı önde.`,
        `Aralarında bu kadar fark olan dövüşçülerin 100 dövüşünde Elo'muz, önde olanın yaklaşık ${o.share} tanesini kazanmasını bekliyor.`,
        ...(o.coinFlip ? ['Bu, yazı turaya yakın.'] : []),
      ].join(' '),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: 'Sıralamada yok',
      notRankedLabel: "UFC'nin kendi ilk 15'inde",
      champion: 'Şampiyon',
      /** A place from 1 to 15. */
      place: (rank: number) => `${rank} numara`,
      /**
       * Where the value holds. `division` only when it isn't the fighter's division by our count; `others`
       * are the other divisions the UFC ranks the fighter in (rank 0 is the champion).
       */
      label: (o: {
        division: string | null;
        others: readonly { rank: number; division: string }[];
      }) =>
        [
          `${o.division ? `${inDivision(o.division)}, ` : ''}UFC'nin kendi sıralamasında`,
          ...o.others.map((other) => `${inDivision(other.division)} ${place(other.rank)}`),
        ].join(', '),
    },
    /** The same place where the row already says "UFC": "Şampiyon", "2 numara", "Hafif Ağır Sıklette 1 numara". */
    officialPlace: (o: { rank: number; division: string | null }) =>
      o.division ? `${inDivision(o.division)} ${place(o.rank)}` : capital(place(o.rank)),
    /** In one line: "UFC şampiyonu", "UFC 2 numarası", "UFC Hafif Ağır Sıklet 1 numarası". Rank 0 is the champion. */
    officialLine: (o: { rank: number; division: string | null }) =>
      `UFC ${o.division ? `${o.division} ` : ''}${o.rank === 0 ? 'şampiyonu' : `${o.rank} numarası`}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name: string, move: 'joined' | 'left') =>
      `${name} (o yıl ${move === 'joined' ? 'katıldı' : 'ayrıldı'})`,
    /** How long a stay lasted. */
    years: {
      span: (from: number, to: number) => `${from}–${to}`,
      /** Still there. */
      since: (year: number) => `${year} yılından beri`,
      /** We know when it started, not if it goes on. */
      joined: (year: number) => `${year} yılında katıldı`,
      until: (year: number) => `${year} yılına kadar`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year: number) => `${year} yılında orada`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: 'Hacim',
      defense: 'Savunma',
      accuracy: 'İsabet',
      takedowns: 'Takedown',
      control: 'Kontrol',
      age: 'Yaş',
      reach: 'Erişim',
    },
    /** An average with one decimal: "5,2". */
    rate: (value: number) => value.toFixed(1).replace('.', ','),
    /** 0 to 1 as a whole percentage: "%45". */
    share: (value: number) => `%${Math.round(100 * value)}`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a: string, b: string) => `${a} vs. ${b}`,
    /** The distance in age, always four or more. */
    years: (years: number) => `${years} yıl`,
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches: number) => `${inches} inç`,
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. The
     * numbers come written with `rate` or `share`.
     */
    volume: (one: string, n: string, two: string, m: string) =>
      `${one} dakikada ${n} önemli vuruş isabet ettiriyor, ${two} ${m}.`,
    defense: (one: string, n: string, two: string, m: string) =>
      `${one} dakikada ${n} önemli vuruş yiyor, ${two} ${m}.`,
    accuracy: (one: string, n: string, two: string, m: string) =>
      `${one} attığı önemli vuruşların ${n} kadarını isabet ettiriyor, ${two} ${m}.`,
    takedowns: (one: string, n: string, two: string, m: string) =>
      `${one} 15 dakikada ${n} takedown yapıyor, ${two} ${m}.`,
    control: (one: string, n: string, two: string, m: string) =>
      `${one} bir dövüşün ${n} kadarında kontrolü elinde tutuyor, ${two} ${m}.`,
    /** Years of birth, as "1990". */
    born: (a: string, yearA: string, b: string, yearB: string) =>
      `${a} ${yearA} doğumlu, ${b} ${yearB}.`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer: string, inches: number, shorter: string, otherInches: number) =>
      `${longer} için erişim ${inches}″, ${shorter} için ${otherInches}″.`,
  },
};
