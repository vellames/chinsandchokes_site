import { plural } from '@/core/format';
import type { Messages } from '..';

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "i lättvikt", "i damernas flugvikt", "i catchweight". */
const inDivision = (division: string) => `i ${lower(division)}`;
/** "Silvas", but "Jones": a genitive adds nothing after s, x or z. */
const of = (name: string) => (/[sxz]$/i.test(name) ? name : `${name}s`);

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: 'vår Elo',
    highestElo: 'Högsta Elo',
    ourRanking: 'Vår ranking',
    /** A place in a ranking. */
    rank: (rank) => `Nr\u00a0${rank}`,
    /** A place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank, division) => `Nr\u00a0${rank} ${inDivision(division)}`,
    notRanked: 'Inte rankad',
    /** The label of a record in one promotion: "In the UFC". */
    inPromotion: (promotion) => `I ${promotion}`,
    born: 'Född',
    height: 'Längd',
    reach: 'Räckvidd',
    stance: 'Ställning',
    /** A reach, in inches. */
    inches: (inches) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole) => `${whole}\u00a0%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: 'Domslut',
      koTko: 'KO/TKO',
      submission: 'Submission',
      disqualification: 'Diskvalificering',
    },
    averageFight: 'I en genomsnittlig match',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: 'Vår etta',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: 'Senaste titelmatchen',
    /** Between the two names of a matchup. */
    versus: 'vs.',
  },
  careerList: {
    /** Column headers. */
    opponent: 'Motståndare',
    howAndWhere: 'Hur och var',
    points: 'Poäng',
    eloAfter: 'Elo efter',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo) => `Elo ${elo} den kvällen`,
    /** A badge on a title fight: keep it short. */
    title: 'Titel',
    /** A kind of decision as the domain names it ("split decision"), as the start of a line. */
    decision: (name) => capitalize(name),
    /**
     * "Submission, round 2, 3:41", "Round 3", "Split decision". `method` is already in the reader's language,
     * `round` is null when the fight went the distance and `time` is the clock of the last round.
     */
    ending: (method, round, time) => {
      const when =
        round === null
          ? null
          : `${method ? 'rond' : 'Rond'} ${round}${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event, day) => (event ? `${event}, ${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card) => `Vår AI-domare: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: 'Annan vinnare',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name, teams) => `${name} tränade på ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before, after) => `<sr>, från ${before} till </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 before the next". */
    beforeNext: (change) => `${change} före nästa`,
    /** Opens the reason for the points: "Why +45". `<sr>` is only for screen readers. */
    why: (change, opponent) => `Varför ${change}<sr> mot ${opponent}</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'Rond för rond',
    seeFight: 'Se matchen',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link, opponent, day) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'Första fightern',
    second: 'Andra fightern',
    submit: 'Jämför',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: 'Övre raden: vår etta. Nedre raden: den senaste titelmatchen.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: { win: 'Vinst', loss: 'Förlust', draw: 'Oavgjort', noContest: 'No contest' },
    /**
     * A shaded stretch of the chart: "Lightweight title, Jun 1, 2024 to Jun 28, 2025", or "..., since May 9,
     * 2026" while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division, from, to) =>
      `Titel ${inDivision(division)}, ${to ? `${from} till ${to}` : `sedan ${from}`}`,
    chartIntro: 'Vår Elo direkt efter varje match. Välj en punkt för att se kvällen.',
    mostWon: 'Flest vunna poäng',
    mostLost: 'Flest förlorade poäng',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent, day) => `mot ${opponent}, ${day}`,
    shaded:
      'Skuggat: från en vunnen titelmatch tills någon annan vann en i den viktklassen. Bälten som lämnats eller fråntagits någon finns inte i vår data.',
    bestWins: 'Bästa vinsterna',
    bestWinsIntro: (name) =>
      `De starkaste fightrarna som ${name} har slagit, efter den Elo de hade den kvällen.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how, day) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: 'Elo den kvällen',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws) => `Facit<sr>, vinster först${draws ? ' och oavgjorda sist' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count) => `Senaste ${count}`,
    /** One form for one or several in Swedish. */
    teams: (count) => plural('sv', count, { one: 'Team', other: 'Team' }),
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo, day) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: 'signifikanta slag som träffat per minut',
    ofThrown: (percent) => `${percent}\u00a0% av de som slagits`,
    absorbed: 'signifikanta slag som tagits emot per minut',
    takedowns: 'nedtagningar per 15 minuter',
    ofTried: (percent) => `${percent}\u00a0% av försöken`,
    /** Under a percentage: "45% of the time in control of the opponent". */
    control: 'av tiden i kontroll över motståndaren',
    intro: (minutes) =>
      `Från ${minutes} minuter av matcher på den här sajten. Ett signifikant slag är varje slag på distans, plus de hårda på nära håll och på marken.`,
    endings: 'Hur matcherna slutade',
    /** Column headers. */
    method: 'Metod',
    won: 'Vunna',
    lost: 'Förlorade',
    legend: 'Lime: vunna. Kontur: förlorade. Bara matcherna på den här sajten.',
    /** "domslut" has one form for one or several. */
    agreement: (same, decisions) =>
      `Vår AI-domare valde samma vinnare som de officiella domarna i <b>${same} av ${decisions}</b> domslut.`,
  },
  fighterMap: {
    /** Follows "51% of the time in control of the opponent". */
    title: 'Var den kontrollen sker',
    more: (name) => `${of(name)} matcher hamnar på marken oftare än de flestas.`,
    less: (name) => `${of(name)} matcher hamnar på marken mer sällan än de flestas.`,
    same: (name) => `${of(name)} matcher hamnar på marken ungefär lika ofta som alla andras.`,
    /** Times are written out: "7:39". */
    controls: (name, time, average) =>
      `I en match på 15 minuter har ${name} kontroll i ${time}. Genomsnittsfightern har kontroll i ${average}.`,
    /** What a screen reader calls the three blocks. */
    places: 'Var matcherna utspelar sig',
    percent: (share) => `${share}\u00a0%`,
    /** One word each, under a percentage. */
    place: { distance: 'Distans', clinch: 'Clinch', ground: 'Mark' },
    averagePlaces: (distance, clinch, ground) =>
      `Genomsnittsfightern: ${distance}\u00a0% på distans, ${clinch}\u00a0% i clinch, ${ground}\u00a0% på marken.`,
    byPosition: 'Tid i kontroll, per position',
    position: {
      halfGuard: 'Halvguard',
      back: 'Rygg',
      guard: 'Guard',
      side: 'Side control',
      mount: 'Mount',
      ground: 'Annat på marken',
      clinch: 'Clinch',
    },
    positionNote: 'Minuter per 15 minuters match. Strecket visar genomsnittsfightern.',
    strikes: 'Var de signifikanta slagen träffar',
    target: { head: 'Huvud', body: 'Kropp', leg: 'Ben' },
    /** `value` is a time or a percentage. */
    average: (value) => `Genomsnittsfightern: ${value}`,
    alike: (name) => `Vem fightas som ${name}?`,
    closestStar: (name) => `Bland stjärnorna ligger ${name} närmast`,
    closest: (name) => `${name} ligger närmast`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a, b) => `${a} vs. ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division, a, b) => `${division} · nr\u00a0${a} mot nr\u00a0${b} i vår ranking`,
    /** Under a name: "No. 3 at Lightweight", "Not ranked at Lightweight", "Not ranked". */
    place: (rank, division) =>
      [rank ? `Nr\u00a0${rank}` : 'Inte rankad', division && inDivision(division)]
        .filter(Boolean)
        .join(' '),
    compareOthers: 'Jämför två andra',
    favors: 'Vem vår Elo håller som favorit',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name, elo) => `<sr>chans för </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count) =>
      plural('sv', count, {
        one: 'Fightern i den här artikeln',
        other: 'Fighters i den här artikeln',
      }),
    ranked: (rank, division, champion) =>
      `${champion ? 'UFC-mästare. ' : ''}Nr\u00a0${rank} ${inDivision(division)} i vår ranking`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: 'Facit och alla matcher',
  },
  reignList: {
    /** Column headers. */
    years: 'År',
    bestElo: 'Bästa Elo',
    widestLead: 'Största ledning',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: 'Senaste titelmatchen:',
    /** What a screen reader calls the list. */
    label: (division) => `${division}: alla ettor`,
    /** "år" and "poäng" have one form for one or several. */
    yearCount: (years) => `${years} år`,
    points: (points) => `${points} poäng`,
    /** A badge on three years or more as our No. 1; short. */
    era: 'Era',
    /** The years of a spell as our No. 1, in words. */
    span: (from, to) => (from === to ? String(from) : `${from} till ${to}`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name, span) => `Visa varje år för ${name}, ${span}`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name, span) => `${name}, ${span}, år för år`,
    year: 'År',
    elo: 'Elo',
    lead: 'Ledning över vår tvåa',
    endOf: (year) => `Slutet av ${year}`,
    noTitleFight: 'Ingen titelmatch än',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: 'Samma fighter',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: 'Laddar matcher',
    fighters: 'Laddar fighters',
  },
  sideBySide: {
    title: 'Sida vid sida',
    intro: (a, b) =>
      `${a} till vänster, ${b} till höger. Lime markerar den bättre siffran, där en är bättre.`,
    /** A fact we don't have. */
    unknown: 'Okänt',
    /** The name of a group of rows, and of its first row. */
    ourElo: 'Vår Elo',
    ufcRanking: 'UFC:s ranking',
    ufcRankingHint: 'Som referens. Den påverkar aldrig vår Elo.',
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'Inte rankad',
    record: 'Facit',
    proRecord: 'Proffsfacit',
    body: 'Kropp',
    bodyNote: 'Inget bättre eller sämre här',
    averageNote: 'Matcher i UFC, Contender Series och Road to UFC på den här sajten',
    landed: 'Signifikanta slag som träffat per minut',
    moreIsBetter: 'Mer är bättre',
    absorbed: 'Signifikanta slag som tagits emot per minut',
    fewerIsBetter: 'Färre är bättre',
    accuracy: 'Signifikanta slag som träffar',
    ofThrown: 'Av de som slagits',
    takedowns: 'Nedtagningar per 15 minuter',
    control: 'Tid i kontroll',
    ofFight: 'Av matchen',
  },
  sourcesBox: {
    title: 'Så vet vi det',
  },
};
