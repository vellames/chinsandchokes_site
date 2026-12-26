import { plural } from '@/core/format';
import type { Messages } from '..';

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** A division inside a sentence: "lehká váha", but "P4P, muži" stays as it is. */
const lower = (text: string) =>
  /^\p{Lu}\p{Ll}/u.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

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
const from = (n: number) =>
  `${[2, 3, 4, 6, 7, 13, 14, 16, 17, 30, 40, 60, 70, 100, 200, 300, 400, 600, 700].includes(head(n)) ? 'ze' : 'z'} ${n}`;

const points = (n: number) => `${n} ${plural('cs', n, { one: 'bod', few: 'body', other: 'bodů' })}`;

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: 'naše Elo',
    highestElo: 'Nejvyšší Elo',
    ourRanking: 'Náš žebříček',
    /** A place in a ranking. */
    rank: (rank: number) => `Č. ${rank}`,
    /** A place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `Č. ${rank}, ${lower(division)}`,
    notRanked: 'Mimo žebříček',
    /** The label of a record in one promotion: "In the UFC". */
    inPromotion: (promotion: string) => `V ${promotion}`,
    born: 'Narození',
    height: 'Výška',
    reach: 'Rozpětí',
    stance: 'Postoj',
    /** A reach, in inches. */
    inches: (inches: number) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole: number) => `${whole}\u00a0%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: 'Rozhodnutí',
      koTko: 'KO/TKO',
      submission: 'Submise',
      disqualification: 'Diskvalifikace',
    },
    averageFight: 'V průměrném zápase',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: 'Naše jednička',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: 'Poslední titulový zápas',
    /** Between the two names of a matchup. */
    versus: 'vs.',
  },
  careerList: {
    /** Column headers. */
    opponent: 'Soupeř',
    howAndWhere: 'Jak a kde',
    points: 'Body',
    eloAfter: 'Elo po zápase',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo: number) => `Elo ${elo} ten večer`,
    /** A badge on a title fight: keep it short. */
    title: 'Titul',
    /** A kind of decision as the domain names it ("split decision"), as the start of a line. */
    decision: (name: string) => capitalize(name),
    /**
     * "Submission, round 2, 3:41", "Round 3", "Split decision". `method` is already in the reader's language,
     * `round` is null when the fight went the distance and `time` is the clock of the last round.
     */
    ending: (method: string | null, round: number | null, time: string | null) => {
      const when = round === null ? null : `${round}. kolo${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event: string | null, day: string) => (event ? `${event}, ${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card: string) => `Náš AI rozhodčí: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: 'Jiný vítěz',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name: string, teams: readonly string[]) =>
      `${name}, tým v té době: ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before: number, after: number) => `<sr>, z ${before} na </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 before the next". */
    beforeNext: (change: string) => `${change} před dalším`,
    /** Opens the reason for the points: "Why +45". `<sr>` is only for screen readers. */
    why: (change: string, opponent: string) => `Proč ${change}<sr>, soupeř ${opponent}</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'Kolo po kole',
    seeFight: 'Zobrazit zápas',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link: string, opponent: string, day: string) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'První bojovník',
    second: 'Druhý bojovník',
    submit: 'Srovnat',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: 'Horní řada: naše jednička. Spodní řada: poslední titulový zápas.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: { win: 'Výhra', loss: 'Prohra', draw: 'Remíza', noContest: 'Bez výsledku' },
    /**
     * A shaded stretch of the chart: "Lightweight title, Jun 1, 2024 to Jun 28, 2025", or "..., since May 9,
     * 2026" while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division: string, from: string, to: string | null) =>
      `Titul, ${lower(division)}: ${to ? `${from} – ${to}` : `od ${from}`}`,
    chartIntro: 'Naše Elo hned po každém zápase. Vyberte bod a uvidíte ten večer.',
    mostWon: 'Nejvíc získaných bodů',
    mostLost: 'Nejvíc ztracených bodů',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent: string, day: string) => `vs. ${opponent}, ${day}`,
    shaded:
      'Podbarveně: od výhry v titulovém zápase do chvíle, kdy titulový zápas v té divizi vyhrál někdo jiný. Uvolněné ani odebrané pásy v našich datech nejsou.',
    bestWins: 'Nejlepší výhry',
    bestWinsIntro: (name: string) =>
      `Nejsilnější soupeři, nad kterými má ${name} výhru, podle Elo, které měli ten večer.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how: string, day: string) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: 'Elo ten večer',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws: boolean) =>
      `Bilance<sr>, výhry jako první${draws ? ' a remízy na konci' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count: number) => `Posl. ${count}`,
    teams: (count: number): string => (count > 1 ? 'Týmy' : 'Tým'),
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo: number, day: string | null) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: 'zasazených významných úderů za minutu',
    ofThrown: (percent: number) => `${percent}\u00a0% z vyslaných`,
    absorbed: 'inkasovaných významných úderů za minutu',
    takedowns: 'takedownů za 15 minut',
    ofTried: (percent: number) => `${percent}\u00a0% z pokusů`,
    /** Under a percentage: "45% of the time in control of the opponent". */
    control: 'času v kontrole nad soupeřem',
    intro: (minutes: number) =>
      `${from(minutes).replace(/^z/, 'Z')} minut zápasů na tomto webu. Významný úder je každý úder z dálky a k tomu ty tvrdé zblízka a na zemi.`,
    endings: 'Jak zápasy skončily',
    /** Column headers. */
    method: 'Způsob',
    won: 'Výhry',
    lost: 'Prohry',
    legend: 'Limetková: výhry. Obrys: prohry. Jen zápasy na tomto webu.',
    agreement: (same: number, decisions: number) =>
      `Náš AI rozhodčí vybral stejného vítěze jako oficiální rozhodčí u <b>${same} ${from(decisions)}</b> rozhodnutí.`,
  },
  fighterMap: {
    /** Follows "51% of the time in control of the opponent". */
    title: 'Kde k té kontrole dochází',
    more: (name: string) => `${name}: zápasy jdou na zem častěji než u většiny.`,
    less: (name: string) => `${name}: zápasy jdou na zem méně často než u většiny.`,
    same: (name: string) => `${name}: zápasy jdou na zem zhruba stejně často jako u ostatních.`,
    /** Times are written out: "7:39". */
    controls: (name: string, time: string, average: string) =>
      `V patnáctiminutovém zápase má ${name} kontrolu ${time}. Průměrný bojovník ${average}.`,
    /** What a screen reader calls the three blocks. */
    places: 'Kde se zápasy odehrávají',
    percent: (share: number) => `${share}\u00a0%`,
    /** One word each, under a percentage. */
    place: { distance: 'Odstup', clinch: 'Klinč', ground: 'Zem' },
    averagePlaces: (distance: number, clinch: number, ground: number) =>
      `Průměrný bojovník: ${distance}\u00a0% v boji na dálku, ${clinch}\u00a0% v klinči, ${ground}\u00a0% na zemi.`,
    byPosition: 'Čas v kontrole podle pozice',
    position: {
      halfGuard: 'Half guard',
      back: 'Záda',
      guard: 'Guard',
      side: 'Side control',
      mount: 'Mount',
      ground: 'Jinde na zemi',
      clinch: 'Klinč',
    },
    positionNote: 'Minuty na 15 minut boje. Čára označuje průměrného bojovníka.',
    strikes: 'Kam dopadají významné údery',
    target: { head: 'Hlava', body: 'Tělo', leg: 'Nohy' },
    /** `value` is a time or a percentage. */
    average: (value: string) => `Průměrný bojovník: ${value}`,
    alike: (name: string) => `Kdo bojuje jako ${name}?`,
    closestStar: (name: string) => `Z hvězd je nejblíž ${name}`,
    closest: (name: string) => `Nejblíž je ${name}`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a: string, b: string) => `${a} vs. ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division: string, a: number, b: number) =>
      `${division} · č. ${a} vs. č. ${b} v našem žebříčku`,
    /** Under a name: "No. 3 at Lightweight", "Not ranked at Lightweight", "Not ranked". */
    place: (rank: number | null, division: string | null) =>
      [rank ? `Č. ${rank}` : 'Mimo žebříček', division && lower(division)]
        .filter(Boolean)
        .join(', '),
    compareOthers: 'Srovnat jiné dva',
    favors: 'Koho favorizuje naše Elo',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name: string, elo: number) => `<sr>šance pro: </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count: number): string =>
      count === 1 ? 'Bojovník z tohoto článku' : 'Bojovníci z tohoto článku',
    ranked: (rank: number, division: string, champion: boolean) =>
      `${champion ? 'Pás UFC. ' : ''}Č. ${rank} v našem žebříčku, ${lower(division)}`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: 'Bilance a všechny zápasy',
  },
  reignList: {
    /** Column headers. */
    years: 'Roky',
    bestElo: 'Nejvyšší Elo',
    widestLead: 'Největší náskok',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: 'Poslední titulový zápas:',
    /** What a screen reader calls the list. */
    label: (division: string) => `${division}: všechny jedničky`,
    yearCount: (years: number) =>
      `${years} ${plural('cs', years, { one: 'rok', few: 'roky', other: 'let' })}`,
    points,
    /** A badge on three years or more as our No. 1; short. */
    era: 'Éra',
    /** The years of a spell as our No. 1, in words. */
    span: (from: number, to: number) => (from === to ? String(from) : `${from}–${to}`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name: string, span: string) => `Zobrazit každý rok: ${name}, ${span}`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name: string, span: string) => `${name}, ${span}, rok po roce`,
    year: 'Rok',
    elo: 'Elo',
    lead: 'Náskok na naši dvojku',
    endOf: (year: number) => `Konec roku ${year}`,
    noTitleFight: 'Zatím žádný titulový zápas',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: 'Tentýž bojovník',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: 'Načítání zápasů',
    fighters: 'Načítání bojovníků',
  },
  sideBySide: {
    title: 'Srovnání v číslech',
    intro: (a: string, b: string) =>
      `${a} vlevo, ${b} vpravo. Limetková označuje lepší číslo tam, kde je jedno lepší.`,
    /** A fact we don't have. */
    unknown: 'Neznámé',
    /** The name of a group of rows, and of its first row. */
    ourElo: 'Naše Elo',
    ufcRanking: 'Žebříček UFC',
    ufcRankingHint: 'Jen pro srovnání. Do našeho Elo nikdy nevstupuje.',
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'Mimo žebříček',
    record: 'Bilance',
    proRecord: 'Profesionální bilance',
    body: 'Tělo',
    bodyNote: 'Tady není lepší ani horší',
    averageNote: 'Zápasy UFC, Contender Series a Road to UFC na tomto webu',
    landed: 'Zasazené významné údery za minutu',
    moreIsBetter: 'Víc je líp',
    absorbed: 'Inkasované významné údery za minutu',
    fewerIsBetter: 'Míň je líp',
    accuracy: 'Významné údery, které zasáhnou',
    ofThrown: 'Z vyslaných',
    takedowns: 'Takedowny za 15 minut',
    control: 'Čas v kontrole',
    ofFight: 'Ze zápasu',
  },
  sourcesBox: {
    title: 'Odkud to víme',
  },
};
