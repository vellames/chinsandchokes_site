import { formatNumber, plural } from '@/core/format';
import type { Messages } from '..';

const number = (value: number) => formatNumber(value, 'de');
const list = (items: readonly string[]) => items.join(', ');
/** After "mit": "1 Punkt", "40 Punkten". */
const withPoints = (n: number) => `${n} ${plural('de', n, { one: 'Punkt', other: 'Punkten' })}`;

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: 'Unser Elo',
    ourAiJudge: 'Unser KI-Punktrichter',
    latestFights: 'Letzte Kämpfe',
    round: (round) => `Runde ${round}`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round) => `R${round}`,
    percent: (value) => `${value}\u00a0%`,
    /** A fighter's place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank, division) => `Nr.\u00a0${rank} im ${division}`,
    /** A part of a whole: "3 of 7" takedowns, "1:20 of 5:00" on the ground. */
    of: (part, whole) => `${part} von ${whole}`,
    /** The link that opens the rest of a list. */
    showOther: (count) => `Die anderen ${count} anzeigen`,
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Submission',
      decision: 'Punktentscheidung',
      dq: 'Disqualifikation',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: 'Kopftreffer',
      body: 'Körpertreffer',
      leg: 'Beintreffer',
      takedowns: 'Takedowns',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division) => `Ganze Rangliste: ${division}`,
    all: 'Alle',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (points) => `Vorsprung der Nr.\u00a01: <b>${points}</b>`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: 'Kämpfe',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: 'Punkte',
  },
  eventList: {
    byYear: 'Events nach Jahr',
  },
  fightElo: {
    title: 'Was der Kampf mit unserem Elo gemacht hat',
    /** `<link>` wraps the words that link to the page about the method. */
    intro:
      'Ein überraschendes Ergebnis bewegt die Zahl stärker, ein klarer Sieg auch. <link>So funktioniert es</link>',
    /** The Elo before and after the fight. */
    fromTo: (before, after) => `${before} auf ${after}`,
    wholeNight:
      'An dem Abend gab es mehr als einen Kampf, das hier ist also die Veränderung für den ganzen Abend.',
  },
  fightList: {
    /** The top line of a fight: "Lightweight title. Submission in round 2". `how` already starts with a capital. */
    heading: (division, isTitle, how) =>
      `${isTitle ? `Titelkampf im ${division}` : division}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event, day) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card) => `Unser KI-Punktrichter: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: 'Anderer Sieger',
  },
  fightResults: {
    official: 'Offizielles Ergebnis',
    wins: (name) => `Sieg für ${name}`,
    /** How it ended, with the judges' totals when there are any: "Unanimous decision: 30–27, 29–28, 29–28". */
    ended: (how, totals) => (totals ? `${how}: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: 'Unser KI-Punktrichter beim Kampfende',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent, close) => `Engste Runde: ${close ? 'nur ' : ''}zu ${percent}\u00a0% sicher`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name, percent, judgesHad) =>
      `${name}, zu ${percent}\u00a0% sicher${judgesHad ? `. Die meisten Punktrichter hatten ${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'Statistik',
    significant: 'Signifikante Treffer',
    knockdowns: 'Knockdowns',
    submissionAttempts: 'Submission-Versuche',
    control: 'Kontrollzeit',
    groundTime: 'Zeit am Boden',
  },
  groupIndex: {
    intro: 'Mit der Zahl der Kämpfer auf dieser Seite.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'Alle Länder',
    allTeams: 'Alle Teams',
    /** A big value: the place in our table of countries or teams. */
    place: (place) => `Nr.\u00a0${place}`,
    /** The label under the place: "No. 3" + "country today, with 40 points". */
    countryToday: (points) => `der Länder heute, mit ${withPoints(points)}`,
    teamToday: (points) => `der Teams heute, mit ${withPoints(points)}`,
    /** The label under a percentage. */
    fightsWon: 'der Kämpfe gewonnen',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws) => `Siege und Niederlagen${draws ? ', Unentschieden am Ende' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'in Titelkämpfen',
    /** The label under a number of fighters. */
    inTop: (top) => `in unseren Top ${top} einer Gewichtsklasse`,
    amongBest: (men, women) =>
      `unter den ${men} besten Männern und ${women} besten Frauen aller Zeiten`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: () => 'Kämpfer auf dieser Seite',
    recordNote:
      'Die Bilanz zählt nur die Kämpfe, bei denen wir wissen, dass der Kämpfer hier trainiert hat. Die anderen Zahlen nehmen das zuletzt angegebene Team jedes Kämpfers.',
    noRecordNote:
      'Wir wissen nicht, in welchen Jahren die Kämpfer hier trainiert haben, deshalb gibt es keine Bilanz. Die Listen nehmen das zuletzt angegebene Team jedes Kämpfers.',
    rankedToday: 'Heute in der Rangliste',
    /** `name` is the country or the team. */
    nobodyRanked: (name) => `${name}: Im Moment steht niemand von hier in unseren Ranglisten.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through) =>
      `Aktive UFC-Kämpfer nach unserem Elo${through ? `, Kämpfe bis ${through}` : ''}.`,
    bestEver: 'Die Besten aller Zeiten',
    everyone: 'Alle, die hier geführt werden',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team) =>
      `Nach dem höchsten Elo, das jeder Kämpfer direkt nach einem Kampf erreicht hat. Es zählen alle, aktiv oder nicht${team ? ', auch wenn dieser Abend vor oder nach der Zeit in diesem Gym lag' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count) => `Männer <count>(${number(count)})</count>`,
    women: (count) => `Frauen <count>(${number(count)})</count>`,
    showTop: (count) => `Die Top ${count} anzeigen`,
    showAll: (count) => `Alle ${count} anzeigen`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event, day) => `Nach ${event}, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name) => `${name}, die neuesten zuerst`,
    none: 'Keine Kämpfe erfasst.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name) => `Sieg gegen ${name}`,
      loss: (name) => `Niederlage gegen ${name}`,
      draw: (name) => `Unentschieden gegen ${name}`,
      no_contest: (name) => `No Contest gegen ${name}`,
    },
    /** A badge on a title fight. */
    title: 'Titel',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: 'Unsere Rangliste',
    ufcRanking: 'UFC-Rangliste',
    lastFight: 'Letzter Kampf',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: 'Letzter Kampf, letzte 3 Jahre',
    notInTop: 'Nicht in den Top 15 der UFC',
  },
  roundPanel: {
    control: 'Kontrolle',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name, percent, factors) =>
      `Unser KI-Punktrichter gab die Runde an <b>${name ?? 'keinen der beiden'}</b> und war sich zu ${percent}\u00a0% sicher.${factors.length > 0 ? ` Am meisten wog: ${list(factors)}.` : ''}`,
    cutShort: 'Punktrichter werten nur Runden, die zu Ende gehen, deshalb hat diese keine Wertung.',
    notScored:
      'Unser KI-Punktrichter hat diese Runde nicht gewertet. Er braucht vollständige Statistiken und Fünf-Minuten-Runden nach den heutigen Regeln.',
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Takedown-Versuche, Minute für Minute',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Gelungen',
    stopped: 'Abgewehrt',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed, tried) => `${landed} von ${tried} gelungen`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'Keine Versuche',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time) => `Der Kampf endete bei ${time}`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time, name, landed) => `${time} ${name}, ${landed ? 'gelungen' : 'abgewehrt'}`,
    /** The same for screen readers. */
    attempt: (time, name, landed) => `${time}: ${name}, ${landed ? 'gelungen' : 'abgewehrt'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: 'Ausgeglichen',
    /** Column header: the name of the judge. */
    judge: 'Punktrichter',
    total: 'Gesamt',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'Wie sicher er ist',
  },
  teamFights: {
    title: 'Wie die Kämpfe des Teams liefen',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total, first, last, team) =>
      `${number(total)} ${plural('de', total, { one: 'Kampf', other: 'Kämpfe' })} von ${first} bis ${last}, nur die, bei denen wir wissen, dass der Kämpfer hier trainiert hat: ${team}.`,
    howTheyEnded: 'Wie sie endeten',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: 'Art',
    won: 'Gewonnen',
    lost: 'Verloren',
    runsHigh:
      'Wir kennen nicht bei jedem Kampf das Team, und bei bekannten Kämpfern, die etwas öfter gewinnen, kennen wir es häufiger. Deshalb fallen diese Zahlen ein wenig zu hoch aus. Ein Kämpfer, der in zwei Gyms trainiert hat, zählt für beide.',
    biggestWins: 'Größte Siege',
    byOpponentElo: 'Nach dem Elo des Gegners an dem Abend.',
    whoWonMost: 'Wer hier am meisten gewonnen hat',
    whileHere: (team) =>
      `Siege und Niederlagen während der Zeit hier (${team}), nicht die ganze Karriere.`,
    showMore: (count) => `${count} weitere anzeigen`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter, opponent) => `<b>${fighter}</b>: Sieg gegen ${opponent}`,
      loss: (fighter, opponent) => `<b>${fighter}</b>: Niederlage gegen ${opponent}`,
      draw: (fighter, opponent) => `<b>${fighter}</b>: Unentschieden gegen ${opponent}`,
      no_contest: (fighter, opponent) => `<b>${fighter}</b> vs. ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how, event, isTitle, day) =>
      `${how}. ${event}${isTitle ? ' (Titelkampf)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'Teams über die Jahre',
    intro:
      'Die Gyms, zu denen wir Jahre haben. Ein Kämpfer kann in mehr als einem gleichzeitig trainieren.',
    /** The tooltip of a bar: the gym and its years ("Since 2019", "2012 to 2015"). */
    stay: (gym, years) => `${gym}, ${years}`,
    alsoListed: (gyms) => `Ebenfalls genannt, ohne Jahre: ${list(gyms)}.`,
  },
};
