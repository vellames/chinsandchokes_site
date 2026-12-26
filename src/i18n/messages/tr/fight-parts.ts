import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('tr');
const list = (items: readonly string[]) => items.join(', ');

/** "Hafif Sıklette"; a list or a name the table doesn't have gets a word that can take the suffix. */
const inDivision = (division: string) => {
  if (division.endsWith('Sıklet')) return `${division}te`;
  return /pound for pound$/i.test(division) ? `${division} listesinde` : `${division} sıkletinde`;
};

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: "Elo'muz",
    ourAiJudge: 'Yapay zekâ hakemimiz',
    latestFights: 'Son dövüşler',
    round: (round: number) => `${round}. raunt`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round: number) => `R${round}`,
    percent: (value: number) => `%${value}`,
    /** A fighter's place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `${inDivision(division)} ${rank} numara`,
    /** A part of a whole: "3 of 7" takedowns, "1:20 of 5:00" on the ground. */
    of: (part: number | string, whole: number | string) => `${part} / ${whole}`,
    /** The link that opens the rest of a list. */
    showOther: (count: number) => `Diğer ${count} tanesini göster`,
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Submission',
      decision: 'Karar',
      dq: 'Diskalifiye',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: 'Kafaya vuruşlar',
      body: 'Gövdeye vuruşlar',
      leg: 'Bacağa vuruşlar',
      takedowns: 'Takedownlar',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division: string) => `${division} sıralamasının tamamı`,
    all: 'Tümü',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (points: number) => `1 numara <b>${points}</b> puan önde`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: 'Dövüş',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: 'Hakemler',
  },
  eventList: {
    byYear: 'Yıllara göre etkinlikler',
  },
  fightElo: {
    title: "Elo'muza etkisi",
    /** `<link>` wraps the words that link to the page about the method. */
    intro:
      'Şaşırtıcı bir sonuç sayıyı daha çok oynatır, net bir galibiyet de öyle. <link>Nasıl çalışıyor</link>',
    /** The Elo before and after the fight. */
    fromTo: (before: number, after: number) => `${before} → ${after}`,
    wholeNight: 'O gece birden fazla dövüş vardı; bu yüzden bu, bütün gecenin değişimi.',
  },
  fightList: {
    /** The top line of a fight: "Lightweight title. Submission in round 2". `how` already starts with a capital. */
    heading: (division: string, isTitle: boolean, how: string) =>
      `${division}${isTitle ? ' kemeri' : ''}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event: string, day: string) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card: string) => `Yapay zekâ hakemimiz: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: 'Farklı kazanan',
  },
  fightResults: {
    official: 'Resmî sonuç',
    wins: (name: string) => `Kazanan: ${name}`,
    /** How it ended, with the judges' totals when there are any: "Unanimous decision: 30–27, 29–28, 29–28". */
    ended: (how: string, totals: string | null) => (totals ? `${how}: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: 'Dövüş bittiğinde yapay zekâ hakemimiz',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent: number, close: boolean) =>
      `En yakın raunt: ${close ? 'yalnızca ' : ''}%${percent} emin`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name: string, percent: number, judgesHad: string | null) =>
      `${name}, %${percent} emin${judgesHad ? `. Hakemlerin çoğu: ${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'İstatistik',
    significant: 'Önemli vuruşlar',
    knockdowns: 'Knockdownlar',
    submissionAttempts: 'Submission denemeleri',
    control: 'Kontrol süresi',
    groundTime: 'Yerde geçen süre',
  },
  groupIndex: {
    intro: 'Bu sitedeki dövüşçü sayısıyla birlikte.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'Bütün ülkeler',
    allTeams: 'Bütün takımlar',
    /** A big value: the place in our table of countries or teams. */
    place: (place: number) => `${place} numara`,
    /** The label under the place: "No. 3" + "country today, with 40 points". */
    countryToday: (points: number) => `bugün ülkeler arasında, ${points} puanla`,
    teamToday: (points: number) => `bugün takımlar arasında, ${points} puanla`,
    /** The label under a percentage. */
    fightsWon: 'kazanılan dövüş oranı',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws: boolean) =>
      `galibiyet ve mağlubiyet${draws ? ', sonda beraberlik' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'kemer maçlarında',
    /** The label under a number of fighters. */
    inTop: (top: number) => `sıralamamızda bir sıkletin ilk ${top} ismi arasında`,
    amongBest: (men: number, women: number) =>
      `tüm zamanların en iyi ${men} erkeği ve ${women} kadını arasında`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: (): string => 'bu sitedeki dövüşçü',
    recordNote:
      'Rekor yalnızca dövüşçünün burada çalıştığını bildiğimiz dövüşleri sayar. Diğer sayılar her dövüşçü için kayıtlı son takımı kullanır.',
    noRecordNote:
      'Dövüşçülerin hangi yıllarda burada çalıştığını bilmiyoruz, bu yüzden rekor yok. Listeler her dövüşçü için kayıtlı son takımı kullanır.',
    rankedToday: 'Bugün sıralamada',
    /** `name` is the country or the team. */
    nobodyRanked: (name: string) => `Şu anda sıralamalarımızda ${name} adına kimse yok.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through: string | null) =>
      `Elo'muza göre aktif UFC dövüşçüleri${through ? `; ${through} tarihine kadarki dövüşler` : ''}.`,
    bestEver: 'Tüm zamanların en iyileri',
    everyone: 'Burada listelenen herkes',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team: boolean) =>
      `Her dövüşçünün bir dövüşün hemen ardından ulaştığı en yüksek Elo puanına göre. Aktif olsun olmasın herkesi sayar${team ? '; o gece bu salondan önce ya da sonra yaşanmış olsa bile' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count: number) => `Erkekler <count>(${number(count)})</count>`,
    women: (count: number) => `Kadınlar <count>(${number(count)})</count>`,
    showTop: (count: number) => `İlk ${count} ismi göster`,
    showAll: (count: number) => `${count} ismin hepsini göster`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event: string, day: string) => `${event} sonrası, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name: string) => `${name}, yeniden eskiye`,
    none: 'Kayıtlı dövüş yok.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name: string) => `${name} karşısında kazandı`,
      loss: (name: string) => `${name} karşısında kaybetti`,
      draw: (name: string) => `${name} ile berabere kaldı`,
      no_contest: (name: string) => `${name} ile sonuçsuz`,
    },
    /** A badge on a title fight. */
    title: 'Kemer',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: 'Sıralamamız',
    ufcRanking: 'UFC sıralaması',
    lastFight: 'Son dövüş',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: 'Son dövüş, son 3 yıl',
    notInTop: "UFC'nin ilk 15'inde değil",
  },
  roundPanel: {
    control: 'Kontrol',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name: string | null, percent: number, factors: readonly string[]) =>
      `${
        name
          ? `Yapay zekâ hakemimize göre raundu alan: <b>${name}</b>. %${percent} emindi.`
          : `Yapay zekâ hakemimiz raundu <b>hiçbir dövüşçüye</b> vermedi ve %${percent} emindi.`
      }${factors.length > 0 ? ` En çok etkileyenler: ${list(factors)}.` : ''}`,
    cutShort: 'Hakemler yalnızca tamamlanan rauntlara puan verir, bu yüzden bu rauntta puan yok.',
    notScored:
      'Yapay zekâ hakemimiz bu raunda puan vermedi. Eksiksiz istatistiklere ve bugünün kurallarıyla beş dakikalık rauntlara ihtiyacı var.',
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name: string) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Takedown denemeleri, dakika dakika',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Başarılı',
    stopped: 'Savunuldu',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed: number, tried: number) => `${tried} denemede ${landed} başarılı`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'Deneme yok',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time: string) => `Dövüş ${time} anında bitti`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time: string, name: string, landed: boolean) =>
      `${time} ${name}, ${landed ? 'başarılı' : 'savunuldu'}`,
    /** The same for screen readers. */
    attempt: (time: string, name: string, landed: boolean) =>
      `${time}: ${name}, ${landed ? 'başarılı' : 'savunuldu'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: 'Berabere',
    /** Column header: the name of the judge. */
    judge: 'Hakem',
    total: 'Toplam',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'Ne kadar emin',
  },
  teamFights: {
    title: 'Dövüşleri nasıl geçti',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total: number, first: string, last: string, team: string) =>
      `${first}–${last} arasında ${number(total)} dövüş; yalnızca dövüşçünün ${team} çatısı altında çalıştığını bildiğimiz dövüşler.`,
    howTheyEnded: 'Nasıl bittiler',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: 'Yöntem',
    won: 'Kazanılan',
    lost: 'Kaybedilen',
    runsHigh:
      'Her dövüşte takımı bilmiyoruz; ünlü dövüşçülerde ise daha sık biliyoruz ve onlar biraz daha çok kazanıyor. Bu yüzden bu sayılar biraz yüksek çıkıyor. İki salonda çalışan bir dövüşçü ikisi için de sayılır.',
    biggestWins: 'En büyük galibiyetler',
    byOpponentElo: 'Rakibin o geceki Elo puanına göre.',
    whoWonMost: 'Burada en çok kim kazandı',
    whileHere: (team: string) =>
      `Bütün kariyer değil, ${team} çatısı altında çalışırken alınan galibiyet ve mağlubiyetler.`,
    showMore: (count: number) => `${count} tane daha göster`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter: string, opponent: string) =>
        `<b>${fighter}</b>, ${opponent} karşısında kazandı`,
      loss: (fighter: string, opponent: string) =>
        `<b>${fighter}</b>, ${opponent} karşısında kaybetti`,
      draw: (fighter: string, opponent: string) =>
        `<b>${fighter}</b>, ${opponent} ile berabere kaldı`,
      no_contest: (fighter: string, opponent: string) => `<b>${fighter}</b> vs. ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how: string, event: string, isTitle: boolean, day: string) =>
      `${how}. ${event}${isTitle ? ' (kemer maçı)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'Yıllar içinde takımlar',
    intro: 'Yıllarını bildiğimiz salonlar. Bir dövüşçü aynı anda birden fazla salonda çalışabilir.',
    /** The tooltip of a bar: the gym and its years ("Since 2019", "2012 to 2015"). */
    stay: (gym: string, years: string) => `${gym}, ${years}`,
    alsoListed: (gyms: readonly string[]) => `Yılı olmadan kayıtlı olanlar: ${list(gyms)}.`,
  },
};
