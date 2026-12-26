import { plural } from '@/core/format';
import type { Messages } from '..';

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: 'unser Elo',
    highestElo: 'Höchstes Elo',
    ourRanking: 'Unsere Rangliste',
    /** A place in a ranking. */
    rank: (rank) => `Nr.\u00a0${rank}`,
    /** A place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank, division) => `Nr.\u00a0${rank} im ${division}`,
    notRanked: 'Nicht in der Rangliste',
    /** The label of a record in one promotion: "In the UFC". */
    inPromotion: (promotion) => `${promotion}-Bilanz`,
    born: 'Geboren',
    height: 'Größe',
    reach: 'Reichweite',
    stance: 'Auslage',
    /** A reach, in inches. */
    inches: (inches) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole) => `${whole}\u00a0%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: 'Punktentscheidung',
      koTko: 'KO/TKO',
      submission: 'Submission',
      disqualification: 'Disqualifikation',
    },
    averageFight: 'In einem durchschnittlichen Kampf',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: 'Unsere Nr.\u00a01',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: 'Letzter Titelkampf',
    /** Between the two names of a matchup. */
    versus: 'vs.',
  },
  careerList: {
    /** Column headers. */
    opponent: 'Gegner',
    howAndWhere: 'Wie und wo',
    points: 'Punkte',
    eloAfter: 'Elo danach',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo) => `Elo ${elo} an dem Abend`,
    /** A badge on a title fight: keep it short. */
    title: 'Titel',
    /** A kind of decision as the domain names it ("split decision"), as the start of a line. */
    decision: (name) => capitalize(name),
    /**
     * "Submission, round 2, 3:41", "Round 3", "Split decision". `method` is already in the reader's language,
     * `round` is null when the fight went the distance and `time` is the clock of the last round.
     */
    ending: (method, round, time) => {
      const when = round === null ? null : `Runde ${round}${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event, day) => (event ? `${event}, ${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card) => `Unser KI-Punktrichter: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: 'Anderer Sieger',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name, teams) => `${name}, Training bei ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before, after) => `<sr>, von ${before} auf </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 before the next". */
    beforeNext: (change) => `${change} vor dem nächsten`,
    /** Opens the reason for the points: "Why +45". `<sr>` is only for screen readers. */
    why: (change, opponent) => `Warum ${change}<sr> gegen ${opponent}</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'Runde für Runde',
    seeFight: 'Kampf ansehen',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link, opponent, day) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'Erster Kämpfer',
    second: 'Zweiter Kämpfer',
    submit: 'Vergleichen',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: 'Obere Reihe: unsere Nr.\u00a01. Untere Reihe: der letzte Titelkampf.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: {
      win: 'Sieg',
      loss: 'Niederlage',
      draw: 'Unentschieden',
      noContest: 'No Contest',
    },
    /**
     * A shaded stretch of the chart: "Lightweight title, Jun 1, 2024 to Jun 28, 2025", or "..., since May 9,
     * 2026" while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division, from, to) =>
      `Titel im ${division}, ${to ? `${from} bis ${to}` : `seit ${from}`}`,
    chartIntro: 'Unser Elo direkt nach jedem Kampf. Wähl einen Punkt, um den Abend zu sehen.',
    mostWon: 'Meiste gewonnene Punkte',
    mostLost: 'Meiste verlorene Punkte',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent, day) => `vs. ${opponent}, ${day}`,
    shaded:
      'Schattiert: von einem Sieg in einem Titelkampf bis zu dem Tag, an dem jemand anderes in dieser Gewichtsklasse einen gewann. Niedergelegte oder aberkannte Gürtel stehen nicht in unseren Daten.',
    bestWins: 'Beste Siege',
    bestWinsIntro: (name) =>
      `Die stärksten Gegner, gegen die ${name} gewonnen hat, nach ihrem Elo an dem Abend.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how, day) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: 'Elo an dem Abend',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws) => `Bilanz<sr>, Siege zuerst${draws ? ' und Unentschieden am Ende' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count) => `Letzte ${count}`,
    teams: (count) => (count > 1 ? 'Teams' : 'Team'),
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo, day) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: 'signifikante Treffer pro Minute gelandet',
    ofThrown: (percent) => `${percent}\u00a0% der Schlagversuche`,
    absorbed: 'signifikante Treffer pro Minute kassiert',
    takedowns: 'Takedowns pro 15 Minuten',
    ofTried: (percent) => `${percent}\u00a0% der versuchten`,
    /** Under a percentage: "45% of the time in control of the opponent". */
    control: 'der Zeit in Kontrolle über den Gegner',
    intro: (minutes) =>
      `Aus ${minutes} Kampfminuten auf dieser Seite. Ein signifikanter Treffer ist jeder Treffer aus der Distanz, dazu die harten im Nahkampf und am Boden.`,
    endings: 'Wie die Kämpfe endeten',
    /** Column headers. */
    method: 'Art',
    won: 'Gewonnen',
    lost: 'Verloren',
    legend: 'Limettengrün: gewonnen. Umriss: verloren. Nur die Kämpfe auf dieser Seite.',
    agreement: (same, decisions) =>
      `Unser KI-Punktrichter hatte denselben Sieger wie die offiziellen Punktrichter in <b>${same} von ${decisions}</b> ${plural('de', decisions, { one: 'Punktentscheidung', other: 'Punktentscheidungen' })}.`,
  },
  fighterMap: {
    /** Follows "51% of the time in control of the opponent". */
    title: 'Wo diese Kontrolle stattfindet',
    more: (name) => `Die Kämpfe von ${name} gehen öfter zu Boden als die der meisten.`,
    less: (name) => `Die Kämpfe von ${name} gehen seltener zu Boden als die der meisten.`,
    same: (name) => `Die Kämpfe von ${name} gehen etwa so oft zu Boden wie die aller anderen.`,
    /** Times are written out: "7:39". */
    controls: (name, time, average) =>
      `In einem 15-Minuten-Kampf hat ${name} ${time} Minuten die Kontrolle. Der durchschnittliche Kämpfer hat sie ${average} Minuten.`,
    /** What a screen reader calls the three blocks. */
    places: 'Wo die Kämpfe stattfinden',
    percent: (share) => `${share}\u00a0%`,
    /** One word each, under a percentage. */
    place: { distance: 'Distanz', clinch: 'Clinch', ground: 'Boden' },
    averagePlaces: (distance, clinch, ground) =>
      `Durchschnittlicher Kämpfer: ${distance}\u00a0% in der Distanz, ${clinch}\u00a0% im Clinch, ${ground}\u00a0% am Boden.`,
    byPosition: 'Kontrollzeit nach Position',
    position: {
      halfGuard: 'Half Guard',
      back: 'Rücken',
      guard: 'Guard',
      side: 'Side Control',
      mount: 'Mount',
      ground: 'Sonst am Boden',
      clinch: 'Clinch',
    },
    positionNote:
      'Minuten pro 15 Kampfminuten. Der Strich markiert den durchschnittlichen Kämpfer.',
    strikes: 'Wo die signifikanten Treffer landen',
    target: { head: 'Kopf', body: 'Körper', leg: 'Beine' },
    /** `value` is a time or a percentage. */
    average: (value) => `Durchschnittlicher Kämpfer: ${value}`,
    alike: (name) => `Wer kämpft wie ${name}?`,
    closestStar: (name) => `Unter den Stars am nächsten dran: ${name}`,
    closest: (name) => `Am nächsten dran: ${name}`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a, b) => `${a} vs. ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division, a, b) =>
      `${division} · Nr.\u00a0${a} vs. Nr.\u00a0${b} in unserer Rangliste`,
    /** Under a name: "No. 3 at Lightweight", "Not ranked at Lightweight", "Not ranked". */
    place: (rank, division) =>
      [rank ? `Nr.\u00a0${rank}` : 'Nicht in der Rangliste', division && `im ${division}`]
        .filter(Boolean)
        .join(' '),
    compareOthers: 'Zwei andere vergleichen',
    favors: 'Wen unser Elo vorn sieht',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name, elo) => `<sr>Chance für </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count) => (count === 1 ? 'Der Kämpfer in diesem Artikel' : 'Kämpfer in diesem Artikel'),
    ranked: (rank, division, champion) =>
      `${champion ? 'UFC-Champion. ' : ''}Nr.\u00a0${rank} im ${division} in unserer Rangliste`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: 'Bilanz und alle Kämpfe',
  },
  reignList: {
    /** Column headers. */
    years: 'Jahre',
    bestElo: 'Bestes Elo',
    widestLead: 'Größter Vorsprung',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: 'Letzter Titelkampf:',
    /** What a screen reader calls the list. */
    label: (division) => `${division}: jede Nr.\u00a01`,
    yearCount: (years) => `${years} ${plural('de', years, { one: 'Jahr', other: 'Jahre' })}`,
    points: (points) => `${points} ${plural('de', points, { one: 'Punkt', other: 'Punkte' })}`,
    /** A badge on three years or more as our No. 1; short. */
    era: 'Ära',
    /** The years of a spell as our No. 1, in words. */
    span: (from, to) => (from === to ? String(from) : `${from} bis ${to}`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name, span) => `Jedes Jahr anzeigen: ${name}, ${span}`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name, span) => `${name}, ${span}, Jahr für Jahr`,
    year: 'Jahr',
    elo: 'Elo',
    lead: 'Vorsprung auf unsere Nr.\u00a02',
    endOf: (year) => `Ende ${year}`,
    noTitleFight: 'Noch kein Titelkampf',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: 'Derselbe Name',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: 'Kämpfe werden geladen',
    fighters: 'Kämpfer werden geladen',
  },
  sideBySide: {
    title: 'Die Daten im Vergleich',
    intro: (a, b) =>
      `${a} links, ${b} rechts. Limettengrün markiert den besseren Wert, wo einer besser ist.`,
    /** A fact we don't have. */
    unknown: 'Unbekannt',
    /** The name of a group of rows, and of its first row. */
    ourElo: 'Unser Elo',
    ufcRanking: 'UFC-Rangliste',
    ufcRankingHint: 'Zum Vergleich. Sie fließt nie in unser Elo ein.',
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'Nicht gelistet',
    record: 'Bilanz',
    proRecord: 'Profibilanz',
    body: 'Körper',
    bodyNote: 'Hier gibt es kein Besser oder Schlechter',
    averageNote: 'Kämpfe von UFC, Contender Series und Road to UFC auf dieser Seite',
    landed: 'Signifikante Treffer pro Minute gelandet',
    moreIsBetter: 'Mehr ist besser',
    absorbed: 'Signifikante Treffer pro Minute kassiert',
    fewerIsBetter: 'Weniger ist besser',
    accuracy: 'Signifikante Treffer, die ankommen',
    ofThrown: 'Von allen Schlagversuchen',
    takedowns: 'Takedowns pro 15 Minuten',
    control: 'Zeit in Kontrolle',
    ofFight: 'Vom Kampf',
  },
  sourcesBox: {
    title: 'Woher wir das wissen',
  },
};
