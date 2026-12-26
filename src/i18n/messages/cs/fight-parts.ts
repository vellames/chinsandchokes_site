import { plural } from '@/core/format';
import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('cs');
const list = (items: readonly string[]) => items.join(', ');

/** The number a Czech reader says first: 23 starts with "dvacet", 3 129 with "tři". */
const head = (n: number): number =>
  n >= 2000
    ? head(Math.floor(n / 1000))
    : n >= 1000
      ? 0
      : n >= 100
        ? Math.floor(n / 100) * 100
        : n >= 20
          ? Math.floor(n / 10) * 10
          : n;

/** "z 5", but "ze 3", "ze 7", "ze 100": "ze" before s-, š- and a cluster (dvou, tří, čtyř, sta). */
const from = (whole: number | string) =>
  `${[2, 3, 4, 6, 7, 13, 14, 16, 17, 30, 40, 60, 70, 100, 200, 300, 400, 600, 700].includes(head(Number.parseInt(String(whole), 10))) ? 'ze' : 'z'} ${whole}`;

/** After "s" (instrumental): "s 1 bodem", "s 40 body", "se 3 body". */
const withPoints = (n: number) =>
  `${[2, 3, 4, 6, 7, 13, 14, 16, 17, 30, 40, 60, 70, 100, 200, 300, 400, 600, 700].includes(head(n)) ? 'se' : 's'} ${n} ${n === 1 ? 'bodem' : 'body'}`;

/** A division inside a sentence: "lehká váha", but "P4P, muži" stays as it is. */
const lower = (text: string) =>
  /^\p{Lu}\p{Ll}/u.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: 'Naše Elo',
    ourAiJudge: 'Náš AI rozhodčí',
    latestFights: 'Poslední zápasy',
    round: (round: number) => `${round}. kolo`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round: number) => `K${round}`,
    percent: (value: number) => `${value}\u00a0%`,
    /** A fighter's place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `Č. ${rank}, ${lower(division)}`,
    /** A part of a whole: "3 of 7" takedowns, "1:20 of 5:00" on the ground. */
    of: (part: number | string, whole: number | string) => `${part} ${from(whole)}`,
    /** The link that opens the rest of a list. */
    showOther: (count: number) =>
      plural('cs', count, {
        one: 'Zobrazit 1 další',
        few: `Zobrazit další ${count}`,
        other: `Zobrazit dalších ${count}`,
      }),
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Submise',
      decision: 'Rozhodnutí',
      dq: 'Diskvalifikace',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: 'Údery na hlavu',
      body: 'Údery na tělo',
      leg: 'Údery na nohy',
      takedowns: 'Takedowny',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division: string) => `Celý žebříček: ${lower(division)}`,
    all: 'Vše',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (apart: number) => `Jednička vede o <b>${apart}</b>`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: 'Zápasy',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: 'Na body',
  },
  eventList: {
    byYear: 'Turnaje podle roku',
  },
  fightElo: {
    title: 'Co to udělalo s naším Elo',
    /** `<link>` wraps the words that link to the page about the method. */
    intro: 'Překvapivý výsledek pohne číslem víc, a jasná výhra také. <link>Jak to funguje</link>',
    /** The Elo before and after the fight. */
    fromTo: (before: number, after: number) => `z ${before} na ${after}`,
    wholeNight: 'Ten večer bylo víc zápasů než jeden, takže tohle je změna za celý večer.',
  },
  fightList: {
    /** The top line of a fight: "Lightweight title. Submission in round 2". `how` already starts with a capital. */
    heading: (division: string, isTitle: boolean, how: string) =>
      `${division}${isTitle ? ', o titul' : ''}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event: string, day: string) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card: string) => `Náš AI rozhodčí: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: 'Jiný vítěz',
  },
  fightResults: {
    official: 'Oficiální výsledek',
    wins: (name: string) => `Vítězí ${name}`,
    /** How it ended, with the judges' totals when there are any: "Unanimous decision: 30–27, 29–28, 29–28". */
    ended: (how: string, totals: string | null) => (totals ? `${how}: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: 'Náš AI rozhodčí v okamžiku ukončení',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent: number, close: boolean) =>
      `Nejtěsnější kolo: jistota ${close ? 'jen ' : ''}${percent}\u00a0%`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name: string, percent: number, judgesHad: string | null) =>
      `${name}, jistota ${percent}\u00a0%${judgesHad ? `. U většiny rozhodčích: ${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'Statistika',
    significant: 'Významné údery',
    knockdowns: 'Knockdowny',
    submissionAttempts: 'Pokusy o submisi',
    control: 'Čas kontroly',
    groundTime: 'Čas na zemi',
  },
  groupIndex: {
    intro: 'S počtem bojovníků na tomto webu.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'Všechny země',
    allTeams: 'Všechny týmy',
    /** A big value: the place in our table of countries or teams. */
    place: (place: number) => `Č. ${place}`,
    /** The label under the place: "No. 3" + "country today, with 40 points". */
    countryToday: (total: number) => `mezi zeměmi dnes, ${withPoints(total)}`,
    teamToday: (total: number) => `mezi týmy dnes, ${withPoints(total)}`,
    /** The label under a percentage. */
    fightsWon: 'vyhraných zápasů',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws: boolean) => `výhry a prohry${draws ? ', remízy na konci' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'v titulových zápasech',
    /** The label under a number of fighters. */
    inTop: (top: number) => `v naší top ${top} některé divize`,
    amongBest: (men: number, women: number) =>
      `mezi ${men} nejlepšími muži a ${women} nejlepšími ženami historie`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: (count: number): string =>
      plural('cs', count, {
        one: 'bojovník na tomto webu',
        few: 'bojovníci na tomto webu',
        other: 'bojovníků na tomto webu',
      }),
    recordNote:
      'Bilance počítá jen zápasy, u kterých víme, že bojovník trénoval tady. Ostatní čísla berou poslední tým uvedený u každého bojovníka.',
    noRecordNote:
      'Nevíme, ve kterých letech tu bojovníci trénovali, takže bilance chybí. Seznamy berou poslední tým uvedený u každého bojovníka.',
    rankedToday: 'Dnes v žebříčku',
    /** `name` is the country or the team. */
    nobodyRanked: (name: string) => `${name}: v našich žebříčcích teď není nikdo.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through: string | null) =>
      `Aktivní bojovníci UFC podle našeho Elo${through ? `, zápasy do ${through}` : ''}.`,
    bestEver: 'Nejlepší v historii',
    everyone: 'Všichni, kdo tu jsou uvedeni',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team: boolean) =>
      `Podle nejvyššího Elo, kterého každý bojovník dosáhl hned po zápase. Počítá se každý, aktivní i neaktivní${team ? ', i když ten večer přišel před tímto gymem nebo po něm' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count: number) => `Muži <count>(${number(count)})</count>`,
    women: (count: number) => `Ženy <count>(${number(count)})</count>`,
    showTop: (count: number) => `Zobrazit top ${count}`,
    showAll: (count: number) =>
      plural('cs', count, {
        one: `Zobrazit ${count}`,
        few: `Zobrazit všechny ${count}`,
        other: `Zobrazit všech ${count}`,
      }),
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event: string, day: string) => `Po ${event}, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name: string) => `${name}, od nejnovějšího`,
    none: 'Žádné zaznamenané zápasy.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name: string) => `Výhra, soupeř ${name}`,
      loss: (name: string) => `Prohra, soupeř ${name}`,
      draw: (name: string) => `Remíza, soupeř ${name}`,
      no_contest: (name: string) => `Bez výsledku, soupeř ${name}`,
    },
    /** A badge on a title fight. */
    title: 'Titul',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: 'Náš žebříček',
    ufcRanking: 'Žebříček UFC',
    lastFight: 'Poslední zápas',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: 'Poslední zápas, poslední 3 roky',
    notInTop: 'Mimo top 15 UFC',
  },
  roundPanel: {
    control: 'Kontrola',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name: string | null, percent: number, factors: readonly string[]) =>
      `${name === null ? 'Náš AI rozhodčí nedal kolo <b>ani jednomu</b>' : `U našeho AI rozhodčího bere kolo <b>${name}</b>`}, jistota ${percent}\u00a0%.${factors.length > 0 ? ` Co rozhodlo nejvíc: ${list(factors)}.` : ''}`,
    cutShort: 'Rozhodčí bodují jen dokončená kola, takže tohle bodování nemá.',
    notScored:
      'Tohle kolo náš AI rozhodčí nebodoval. Potřebuje úplné statistiky a pětiminutová kola podle dnešních pravidel.',
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name: string) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Pokusy o takedown, minutu po minutě',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Úspěšný',
    stopped: 'Ubráněný',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed: number, tried: number) => `Úspěšných ${landed} ${from(tried)}`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'Žádný pokus',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time: string) => `Zápas skončil v čase ${time}`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time: string, name: string, landed: boolean) =>
      `${time} ${name}, ${landed ? 'úspěšný' : 'ubráněný'}`,
    /** The same for screen readers. */
    attempt: (time: string, name: string, landed: boolean) =>
      `${time}: ${name}, ${landed ? 'úspěšný' : 'ubráněný'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: 'Nerozhodně',
    /** Column header: the name of the judge. */
    judge: 'Rozhodčí',
    total: 'Celkem',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'Jak moc si je jistý',
  },
  teamFights: {
    title: 'Jak dopadly jeho zápasy',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total: number, first: string, last: string, team: string) =>
      `${number(total)} ${plural('cs', total, { one: 'zápas', few: 'zápasy', other: 'zápasů' })} z let ${first}–${last}, jen ty, u kterých víme, že bojovník trénoval v týmu ${team}.`,
    howTheyEnded: 'Jak skončily',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: 'Způsob',
    won: 'Výhry',
    lost: 'Prohry',
    runsHigh:
      'Tým neznáme u každého zápasu a častěji ho známe u slavných bojovníků, kteří vyhrávají o něco víc. Tahle čísla jsou proto trochu nadsazená. Bojovník, který trénoval ve dvou gymech, se počítá oběma.',
    biggestWins: 'Největší výhry',
    byOpponentElo: 'Podle Elo soupeře ten večer.',
    whoWonMost: 'Kdo tu vyhrál nejvíckrát',
    whileHere: (team: string) => `Výhry a prohry během tréninku v týmu ${team}, ne celá kariéra.`,
    showMore: (count: number) =>
      plural('cs', count, {
        one: 'Zobrazit 1 další',
        few: `Zobrazit další ${count}`,
        other: `Zobrazit dalších ${count}`,
      }),
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter: string, opponent: string) => `<b>${fighter}</b> poráží ${opponent}`,
      loss: (fighter: string, opponent: string) => `<b>${fighter}</b> prohrává, soupeř ${opponent}`,
      draw: (fighter: string, opponent: string) => `<b>${fighter}</b> remizuje, soupeř ${opponent}`,
      no_contest: (fighter: string, opponent: string) => `<b>${fighter}</b> vs. ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how: string, event: string, isTitle: boolean, day: string) =>
      `${how}. ${event}${isTitle ? ' (titulový zápas)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'Týmy v průběhu let',
    intro: 'Gymy, u kterých známe roky. Bojovník může trénovat ve více gymech najednou.',
    /** The tooltip of a bar: the gym and its years ("Since 2019", "2012 to 2015"). */
    stay: (gym: string, years: string) => `${gym}, ${years}`,
    alsoListed: (gyms: readonly string[]) => `Uvedeny jsou i tyto, bez let: ${list(gyms)}.`,
  },
};
