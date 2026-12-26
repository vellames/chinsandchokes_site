import { plural } from '@/core/format';
import type { Messages } from '..';

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "in het lichtgewicht"; a list that isn't a weight class reads "in catchweight". */
const inDivision = (division: string) =>
  /gewicht/i.test(division) ? `in het ${lower(division)}` : `in ${lower(division)}`;

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: 'onze Elo',
    highestElo: 'Hoogste Elo',
    ourRanking: 'Onze ranglijst',
    /** A place in a ranking. */
    rank: (rank: number) => `Nr. ${rank}`,
    /** A place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `Nr. ${rank} ${inDivision(division)}`,
    notRanked: 'Niet op de ranglijst',
    /** The label of a record in one promotion: "In the UFC". */
    inPromotion: (promotion: string) => `In de ${promotion}`,
    born: 'Geboren',
    height: 'Lengte',
    reach: 'Reikwijdte',
    stance: 'Stand',
    /** A reach, in inches. */
    inches: (inches: number) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole: number) => `${whole}%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: 'Beslissing',
      koTko: 'KO/TKO',
      submission: 'Submission',
      disqualification: 'Diskwalificatie',
    },
    averageFight: 'In een gemiddeld gevecht',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: 'Onze nr. 1',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: 'Laatste titelgevecht',
    /** Between the two names of a matchup. */
    versus: 'vs.',
  },
  careerList: {
    /** Column headers. */
    opponent: 'Tegenstander',
    howAndWhere: 'Hoe en waar',
    points: 'Punten',
    eloAfter: 'Elo erna',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo: number) => `Elo ${elo} die avond`,
    /** A badge on a title fight: keep it short. */
    title: 'Titel',
    /** A kind of decision as the domain names it ("split decision"), as the start of a line. */
    decision: (name: string) => capitalize(name),
    /**
     * "Submission, round 2, 3:41", "Round 3", "Split decision". `method` is already in the reader's language,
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
    aiJudge: (card: string) => `Ons AI-jurylid: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: 'Andere winnaar',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name: string, teams: readonly string[]) =>
      `${name} trainde bij ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before: number, after: number) =>
      `<sr>, van ${before} naar </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 before the next". */
    beforeNext: (change: string) => `${change} voor het volgende`,
    /** Opens the reason for the points: "Why +45". `<sr>` is only for screen readers. */
    why: (change: string, opponent: string) => `Waarom ${change}<sr> tegen ${opponent}</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'Ronde voor ronde',
    seeFight: 'Bekijk het gevecht',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link: string, opponent: string, day: string) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'Eerste vechter',
    second: 'Tweede vechter',
    submit: 'Vergelijk',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: 'Bovenste rij: onze nr. 1. Onderste rij: het laatste titelgevecht.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: { win: 'Winst', loss: 'Verlies', draw: 'Gelijkspel', noContest: 'No contest' },
    /**
     * A shaded stretch of the chart: "Lightweight title, Jun 1, 2024 to Jun 28, 2025", or "..., since May 9,
     * 2026" while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division: string, from: string, to: string | null) =>
      `Titel ${inDivision(division)}, ${to ? `${from} tot ${to}` : `sinds ${from}`}`,
    chartIntro: 'Onze Elo direct na elk gevecht. Kies een punt om de avond te zien.',
    mostWon: 'Meeste punten gewonnen',
    mostLost: 'Meeste punten verloren',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent: string, day: string) => `tegen ${opponent}, ${day}`,
    shaded:
      'Gearceerd: van een gewonnen titelgevecht tot iemand anders er een won in die divisie. Gordels die zijn opgegeven of afgenomen staan niet in onze data.',
    bestWins: 'Beste zeges',
    bestWinsIntro: (name: string) =>
      `De sterkste vechters van wie ${name} won, op de Elo die ze die avond hadden.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how: string, day: string) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: 'Elo die avond',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws: boolean) =>
      `Record<sr>, zeges eerst${draws ? ' en gelijke spelen als laatste' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count: number) => `Laatste ${count}`,
    teams: (count: number): string => (count > 1 ? 'Teams' : 'Team'),
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo: number, day: string | null) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: 'significante treffers per minuut',
    ofThrown: (percent: number) => `${percent}% van de pogingen raak`,
    absorbed: 'significante treffers geïncasseerd per minuut',
    takedowns: 'takedowns per 15 minuten',
    ofTried: (percent: number) => `${percent}% van de pogingen gelukt`,
    /** Under a percentage: "45% of the time in control of the opponent". */
    control: 'van de tijd de controle over de tegenstander',
    intro: (minutes: number) =>
      `Uit ${minutes} minuten aan gevechten op deze site. Een significante treffer is elke treffer van afstand, plus de harde van dichtbij en op de grond.`,
    endings: 'Hoe de gevechten eindigden',
    /** Column headers. */
    method: 'Manier',
    won: 'Gewonnen',
    lost: 'Verloren',
    legend: 'Limoengroen: gewonnen. Omlijnd: verloren. Alleen de gevechten op deze site.',
    agreement: (same: number, decisions: number) =>
      `Ons AI-jurylid koos in <b>${same} van de ${decisions}</b> ${plural('nl', decisions, { one: 'beslissing', other: 'beslissingen' })} dezelfde winnaar als de officiële juryleden.`,
  },
  fighterMap: {
    /** Follows "51% of the time in control of the opponent". */
    title: 'Waar die controle plaatsvindt',
    more: (name: string) =>
      `De gevechten van ${name} gaan vaker naar de grond dan bij de meeste vechters.`,
    less: (name: string) =>
      `De gevechten van ${name} gaan minder vaak naar de grond dan bij de meeste vechters.`,
    same: (name: string) =>
      `De gevechten van ${name} gaan ongeveer even vaak naar de grond als bij ieder ander.`,
    /** Times are written out: "7:39". */
    controls: (name: string, time: string, average: string) =>
      `In een gevecht van 15 minuten heeft ${name} ${time} de controle. De gemiddelde vechter heeft ${average} de controle.`,
    /** What a screen reader calls the three blocks. */
    places: 'Waar de gevechten zich afspelen',
    percent: (share: number) => `${share}%`,
    /** One word each, under a percentage. */
    place: { distance: 'Afstand', clinch: 'Clinch', ground: 'Grond' },
    averagePlaces: (distance: number, clinch: number, ground: number) =>
      `Gemiddelde vechter: ${distance}% op afstand, ${clinch}% in de clinch, ${ground}% op de grond.`,
    byPosition: 'Controletijd per positie',
    position: {
      halfGuard: 'Half guard',
      back: 'Rug',
      guard: 'Guard',
      side: 'Side control',
      mount: 'Mount',
      ground: 'Elders op de grond',
      clinch: 'Clinch',
    },
    positionNote: 'Minuten per 15 minuten vechten. De streep markeert de gemiddelde vechter.',
    strikes: 'Waar de significante treffers aankomen',
    target: { head: 'Hoofd', body: 'Lichaam', leg: 'Benen' },
    /** `value` is a time or a percentage. */
    average: (value: string) => `Gemiddelde vechter: ${value}`,
    alike: (name: string) => `Wie vecht zoals ${name}?`,
    closestStar: (name: string) => `Van de sterren komt ${name} het dichtst in de buurt`,
    closest: (name: string) => `${name} komt het dichtst in de buurt`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a: string, b: string) => `${a} vs. ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division: string, a: number, b: number) =>
      `${division} · Nr. ${a} vs. nr. ${b} op onze ranglijst`,
    /** Under a name: "No. 3 at Lightweight", "Not ranked at Lightweight", "Not ranked". */
    place: (rank: number | null, division: string | null) =>
      [rank ? `Nr. ${rank}` : 'Niet op de ranglijst', division && inDivision(division)]
        .filter(Boolean)
        .join(' '),
    compareOthers: 'Vergelijk twee anderen',
    favors: 'Wie volgens onze Elo de favoriet is',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name: string, elo: number) => `<sr>kans voor </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count: number): string =>
      plural('nl', count, {
        one: 'De vechter in dit artikel',
        other: 'Vechters in dit artikel',
      }),
    ranked: (rank: number, division: string, champion: boolean) =>
      `${champion ? 'UFC-kampioen. ' : ''}Nr. ${rank} ${inDivision(division)} op onze ranglijst`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: 'Record en elk gevecht',
  },
  reignList: {
    /** Column headers. */
    years: 'Jaren',
    bestElo: 'Beste Elo',
    widestLead: 'Grootste voorsprong',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: 'Laatste titelgevecht:',
    /** What a screen reader calls the list. */
    label: (division: string) => `${division}: elke nr. 1`,
    yearCount: (years: number) => `${years} jaar`,
    points: (points: number) =>
      `${points} ${plural('nl', points, { one: 'punt', other: 'punten' })}`,
    /** A badge on three years or more as our No. 1; short. */
    era: 'Tijdperk',
    /** The years of a spell as our No. 1, in words. */
    span: (from: number, to: number) => (from === to ? String(from) : `${from} tot ${to}`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name: string, span: string) => `Toon elk jaar van ${name}, ${span}`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name: string, span: string) => `${name}, ${span}, jaar voor jaar`,
    year: 'Jaar',
    elo: 'Elo',
    lead: 'Voorsprong op onze nr. 2',
    endOf: (year: number) => `Eind ${year}`,
    noTitleFight: 'Nog geen titelgevecht',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: 'Dezelfde vechter',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: 'Gevechten laden',
    fighters: 'Vechters laden',
  },
  sideBySide: {
    title: 'Cijfers op een rij',
    intro: (a: string, b: string) =>
      `${a} links, ${b} rechts. Limoengroen markeert het betere getal, waar er een beter is.`,
    /** A fact we don't have. */
    unknown: 'Onbekend',
    /** The name of a group of rows, and of its first row. */
    ourElo: 'Onze Elo',
    ufcRanking: 'UFC-ranglijst',
    ufcRankingHint: 'Ter vergelijking. Ze telt nooit mee in onze Elo.',
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'Niet op de ranglijst',
    record: 'Record',
    proRecord: 'Profrecord',
    body: 'Lichaam',
    bodyNote: 'Hier is niets beter of slechter',
    averageNote: 'Gevechten in de UFC, de Contender Series en Road to UFC op deze site',
    landed: 'Significante treffers per minuut',
    moreIsBetter: 'Meer is beter',
    absorbed: 'Significante treffers geïncasseerd per minuut',
    fewerIsBetter: 'Minder is beter',
    accuracy: 'Significante slagen die raak zijn',
    ofThrown: 'Van de pogingen',
    takedowns: 'Takedowns per 15 minuten',
    control: 'Controletijd',
    ofFight: 'Van het gevecht',
  },
  sourcesBox: {
    title: 'Hoe we dit weten',
  },
};
