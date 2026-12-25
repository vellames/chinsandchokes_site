const number = (value: number) => value.toLocaleString('en-US');
const list = (items: readonly string[]) => items.join(', ');

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts = {
  /** Words more than one block uses. */
  common: {
    ourElo: 'Our Elo',
    ourAiJudge: 'Our AI judge',
    latestFights: 'Latest fights',
    round: (round: number) => `Round ${round}`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round: number) => `R${round}`,
    percent: (value: number) => `${value}%`,
    /** A fighter's place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `No. ${rank} at ${division}`,
    /** A part of a whole: "3 of 7" takedowns, "1:20 of 5:00" on the ground. */
    of: (part: number | string, whole: number | string) => `${part} of ${whole}`,
    /** The link that opens the rest of a list. */
    showOther: (count: number) => `Show the other ${count}`,
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Submission',
      decision: 'Decision',
      dq: 'Disqualification',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: 'Head strikes',
      body: 'Body strikes',
      leg: 'Leg strikes',
      takedowns: 'Takedowns',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division: string) => `Full ${division} ranking`,
    all: 'All',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (points: number) => `No. 1 leads by <b>${points}</b>`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: 'Fights',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: 'Judges',
  },
  eventList: {
    byYear: 'Events by year',
  },
  fightElo: {
    title: 'What it did to our Elo',
    /** `<link>` wraps the words that link to the page about the method. */
    intro:
      'A surprising result moves the number more, and so does a clear win. <link>How it works</link>',
    /** The Elo before and after the fight. */
    fromTo: (before: number, after: number) => `${before} to ${after}`,
    wholeNight:
      'There was more than one fight that night, so this is the change for the whole night.',
  },
  fightList: {
    /** The top line of a fight: "Lightweight title. Submission in round 2". `how` already starts with a capital. */
    heading: (division: string, isTitle: boolean, how: string) =>
      `${division}${isTitle ? ' title' : ''}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event: string, day: string) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card: string) => `Our AI judge: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: 'Different winner',
  },
  fightResults: {
    official: 'Official result',
    wins: (name: string) => `${name} wins`,
    /** How it ended, with the judges' totals when there are any: "Unanimous decision: 30–27, 29–28, 29–28". */
    ended: (how: string, totals: string | null) => (totals ? `${how}: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: 'Our AI judge when it ended',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent: number, close: boolean) =>
      `Closest round: ${close ? 'only ' : ''}${percent}% sure`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name: string, percent: number, judgesHad: string | null) =>
      `${name}, ${percent}% sure${judgesHad ? `. Most judges had ${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'Stat',
    significant: 'Significant strikes',
    knockdowns: 'Knockdowns',
    submissionAttempts: 'Submission attempts',
    control: 'Control time',
    groundTime: 'Time on the ground',
  },
  groupIndex: {
    intro: 'With the number of fighters on this site.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'All countries',
    allTeams: 'All teams',
    /** A big value: the place in our table of countries or teams. */
    place: (place: number) => `No. ${place}`,
    /** The label under the place: "No. 3" + "country today, with 40 points". */
    countryToday: (points: number) => `country today, with ${points} points`,
    teamToday: (points: number) => `team today, with ${points} points`,
    /** The label under a percentage. */
    fightsWon: 'of the fights won',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws: boolean) => `wins and losses${draws ? ', draws last' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'in title fights',
    /** The label under a number of fighters. */
    inTop: (top: number) => `in our top ${top} of a division`,
    amongBest: (men: number, women: number) =>
      `among the ${men} best men and ${women} best women ever`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: (count: number): string =>
      count === 1 ? 'fighter on this site' : 'fighters on this site',
    recordNote:
      'The record counts only the fights when we know the fighter trained here. The other numbers use the latest team listed for each fighter.',
    noRecordNote:
      "We don't know in which years the fighters trained here, so there's no record. The lists use the latest team listed for each fighter.",
    rankedToday: 'Ranked today',
    /** `name` is the country or the team. */
    nobodyRanked: (name: string) => `Nobody from ${name} is in our rankings right now.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through: string | null) =>
      `Active UFC fighters by our Elo${through ? `, fights through ${through}` : ''}.`,
    bestEver: 'The best ever',
    everyone: 'Everyone listed here',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team: boolean) =>
      `By the highest Elo each fighter reached right after a fight. It counts everyone, active or not${team ? ', even when that night came before or after this gym' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count: number) => `Men <count>(${number(count)})</count>`,
    women: (count: number) => `Women <count>(${number(count)})</count>`,
    showTop: (count: number) => `Show the top ${count}`,
    showAll: (count: number) => `Show all ${count}`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event: string, day: string) => `After ${event}, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name: string) => `${name}, most recent first`,
    none: 'No fights on record.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name: string) => `Beat ${name}`,
      loss: (name: string) => `Lost to ${name}`,
      draw: (name: string) => `Drew with ${name}`,
      no_contest: (name: string) => `No contest with ${name}`,
    },
    /** A badge on a title fight. */
    title: 'Title',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: 'Our ranking',
    ufcRanking: 'UFC ranking',
    lastFight: 'Last fight',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: 'Last fight, last 3 years',
    notInTop: 'Not in the UFC top 15',
  },
  roundPanel: {
    control: 'Control',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name: string | null, percent: number, factors: readonly string[]) =>
      `Our AI judge gave it to <b>${name ?? 'neither fighter'}</b> and was ${percent}% sure.${factors.length > 0 ? ` What moved it most: ${list(factors)}.` : ''}`,
    cutShort: 'Judges only score rounds that finish, so this one has no score.',
    notScored:
      "Our AI judge didn't score this round. It needs complete stats and five-minute rounds under today's rules.",
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name: string) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Takedown attempts, minute by minute',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Landed',
    stopped: 'Stopped',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed: number, tried: number) => `Landed ${landed} of ${tried}`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'No attempts',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time: string) => `The fight ended at ${time}`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time: string, name: string, landed: boolean) =>
      `${time} ${name}, ${landed ? 'landed' : 'stopped'}`,
    /** The same for screen readers. */
    attempt: (time: string, name: string, landed: boolean) =>
      `${time}: ${name}, ${landed ? 'landed' : 'stopped'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: 'Even',
    /** Column header: the name of the judge. */
    judge: 'Judge',
    total: 'Total',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'How sure it is',
  },
  teamFights: {
    title: 'How its fights went',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total: number, first: string, last: string, team: string) =>
      `${number(total)} ${total === 1 ? 'fight' : 'fights'} from ${first} to ${last}, only the ones when we know the fighter trained at ${team}.`,
    howTheyEnded: 'How they ended',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: 'Method',
    won: 'Won',
    lost: 'Lost',
    runsHigh:
      "We don't know the team in every fight, and we know it more often for famous fighters, who win a bit more. So these numbers run a little high. A fighter who trained at two gyms counts for both.",
    biggestWins: 'Biggest wins',
    byOpponentElo: "By the opponent's Elo on the night.",
    whoWonMost: 'Who won the most here',
    whileHere: (team: string) => `Wins and losses while training at ${team}, not the whole career.`,
    showMore: (count: number) => `Show ${count} more`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter: string, opponent: string) => `<b>${fighter}</b> beat ${opponent}`,
      loss: (fighter: string, opponent: string) => `<b>${fighter}</b> lost to ${opponent}`,
      draw: (fighter: string, opponent: string) => `<b>${fighter}</b> drew with ${opponent}`,
      no_contest: (fighter: string, opponent: string) => `<b>${fighter}</b> vs. ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how: string, event: string, isTitle: boolean, day: string) =>
      `${how}. ${event}${isTitle ? ' (title fight)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'Teams over the years',
    intro: 'The gyms we have years for. A fighter can train at more than one at the same time.',
    /** The tooltip of a bar: the gym and its years ("Since 2019", "2012 to 2015"). */
    stay: (gym: string, years: string) => `${gym}, ${years}`,
    alsoListed: (gyms: readonly string[]) => `Also listed, with no years: ${list(gyms)}.`,
  },
};
