const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: 'our Elo',
    highestElo: 'Highest Elo',
    ourRanking: 'Our ranking',
    /** A place in a ranking. */
    rank: (rank: number) => `No. ${rank}`,
    /** A place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `No. ${rank} at ${division}`,
    notRanked: 'Not ranked',
    /** The label of a record in one promotion: "In the UFC". */
    inPromotion: (promotion: string) => `In the ${promotion}`,
    born: 'Born',
    height: 'Height',
    reach: 'Reach',
    stance: 'Stance',
    /** A reach, in inches. */
    inches: (inches: number) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole: number) => `${whole}%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: 'Decision',
      koTko: 'KO/TKO',
      submission: 'Submission',
      disqualification: 'Disqualification',
    },
    averageFight: 'In an average fight',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: 'Our No. 1',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: 'Last title fight',
    /** Between the two names of a matchup. */
    versus: 'vs.',
  },
  careerList: {
    /** Column headers. */
    opponent: 'Opponent',
    howAndWhere: 'How and where',
    points: 'Points',
    eloAfter: 'Elo after',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo: number) => `Elo ${elo} that night`,
    /** A badge on a title fight: keep it short. */
    title: 'Title',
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
          : `${method ? 'round' : 'Round'} ${round}${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event: string | null, day: string) => (event ? `${event}, ${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card: string) => `Our AI judge: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: 'Different winner',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name: string, teams: readonly string[]) => `${name} trained at ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before: number, after: number) =>
      `<sr>, from ${before} to </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 before the next". */
    beforeNext: (change: string) => `${change} before the next`,
    /** Opens the reason for the points: "Why +45". `<sr>` is only for screen readers. */
    why: (change: string, opponent: string) => `Why ${change}<sr> against ${opponent}</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'Round by round',
    seeFight: 'See the fight',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link: string, opponent: string, day: string) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'First fighter',
    second: 'Second fighter',
    submit: 'Compare',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: 'Top row: our No. 1. Bottom row: the last title fight.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: { win: 'Win', loss: 'Loss', draw: 'Draw', noContest: 'No contest' },
    /**
     * A shaded stretch of the chart: "Lightweight title, Jun 1, 2024 to Jun 28, 2025", or "..., since May 9,
     * 2026" while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division: string, from: string, to: string | null) =>
      `${division} title, ${to ? `${from} to ${to}` : `since ${from}`}`,
    chartIntro: 'Our Elo right after each fight. Pick a point to see the night.',
    mostWon: 'Most points won',
    mostLost: 'Most points lost',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent: string, day: string) => `vs. ${opponent}, ${day}`,
    shaded:
      "Shaded: from a title-fight win until someone else won one in that division. Belts given up or taken away aren't in our data.",
    bestWins: 'Best wins',
    bestWinsIntro: (name: string) =>
      `The strongest fighters ${name} beat, by the Elo they had that night.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how: string, day: string) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: 'Elo that night',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws: boolean) => `Record<sr>, wins first${draws ? ' and draws last' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count: number) => `Last ${count}`,
    teams: (count: number): string => (count > 1 ? 'Teams' : 'Team'),
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo: number, day: string | null) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: 'significant strikes landed per minute',
    ofThrown: (percent: number) => `${percent}% of the ones thrown`,
    absorbed: 'significant strikes taken per minute',
    takedowns: 'takedowns per 15 minutes',
    ofTried: (percent: number) => `${percent}% of the ones tried`,
    /** Under a percentage: "45% of the time in control of the opponent". */
    control: 'of the time in control of the opponent',
    intro: (minutes: number) =>
      `From ${minutes} minutes of fights on this site. A significant strike is any strike from a distance, plus the hard ones up close and on the ground.`,
    endings: 'How the fights ended',
    /** Column headers. */
    method: 'Method',
    won: 'Won',
    lost: 'Lost',
    legend: 'Lime: won. Outline: lost. Only the fights on this site.',
    agreement: (same: number, decisions: number) =>
      `Our AI judge picked the same winner as the official judges in <b>${same} of ${decisions}</b> ${decisions === 1 ? 'decision' : 'decisions'}.`,
  },
  fighterMap: {
    /** Follows "51% of the time in control of the opponent". */
    title: 'Where that control happens',
    more: (name: string) => `${name}'s fights go to the ground more than most.`,
    less: (name: string) => `${name}'s fights go to the ground less than most.`,
    same: (name: string) => `${name}'s fights go to the ground about as much as anyone's.`,
    /** Times are written out: "7:39". */
    controls: (name: string, time: string, average: string) =>
      `In a 15-minute fight, ${name} controls ${time}. The average fighter controls ${average}.`,
    /** What a screen reader calls the three blocks. */
    places: 'Where the fights take place',
    percent: (share: number) => `${share}%`,
    /** One word each, under a percentage. */
    place: { distance: 'Distance', clinch: 'Clinch', ground: 'Ground' },
    averagePlaces: (distance: number, clinch: number, ground: number) =>
      `Average fighter: ${distance}% at distance, ${clinch}% in the clinch, ${ground}% on the ground.`,
    byPosition: 'Time in control, by position',
    position: {
      halfGuard: 'Half guard',
      back: 'Back',
      guard: 'Guard',
      side: 'Side control',
      mount: 'Mount',
      ground: 'Elsewhere on the ground',
      clinch: 'Clinch',
    },
    positionNote: 'Minutes per 15 of fighting. The line marks the average fighter.',
    strikes: 'Where the significant strikes land',
    target: { head: 'Head', body: 'Body', leg: 'Legs' },
    /** `value` is a time or a percentage. */
    average: (value: string) => `Average fighter: ${value}`,
    alike: (name: string) => `Who fights like ${name}?`,
    closestStar: (name: string) => `Among the stars, ${name} is the closest`,
    closest: (name: string) => `${name} is the closest`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a: string, b: string) => `${a} vs. ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division: string, a: number, b: number) =>
      `${division} · No. ${a} vs. No. ${b} in our ranking`,
    /** Under a name: "No. 3 at Lightweight", "Not ranked at Lightweight", "Not ranked". */
    place: (rank: number | null, division: string | null) =>
      [rank ? `No. ${rank}` : 'Not ranked', division && `at ${division}`].filter(Boolean).join(' '),
    compareOthers: 'Compare two others',
    favors: 'Who our Elo favors',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name: string, elo: number) => `<sr>chance for </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count: number): string =>
      count === 1 ? 'The fighter in this story' : 'Fighters in this story',
    ranked: (rank: number, division: string, champion: boolean) =>
      `${champion ? 'UFC champion. ' : ''}No. ${rank} at ${division} in our ranking`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: 'Record and every fight',
  },
  reignList: {
    /** Column headers. */
    years: 'Years',
    bestElo: 'Best Elo',
    widestLead: 'Widest lead',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: 'Last title fight:',
    /** What a screen reader calls the list. */
    label: (division: string) => `${division}: every No. 1`,
    yearCount: (years: number) => (years === 1 ? '1 year' : `${years} years`),
    points: (points: number) => `${points} ${points === 1 ? 'point' : 'points'}`,
    /** A badge on three years or more as our No. 1; short. */
    era: 'Era',
    /** The years of a spell as our No. 1, in words. */
    span: (from: number, to: number) => (from === to ? String(from) : `${from} to ${to}`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name: string, span: string) => `Show each year of ${name}, ${span}`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name: string, span: string) => `${name}, ${span}, year by year`,
    year: 'Year',
    elo: 'Elo',
    lead: 'Lead over our No. 2',
    endOf: (year: number) => `End of ${year}`,
    noTitleFight: 'No title fight yet',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: 'Same fighter',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: 'Loading fights',
    fighters: 'Loading fighters',
  },
  sideBySide: {
    title: 'Tale of the tape',
    intro: (a: string, b: string) =>
      `${a} on the left, ${b} on the right. Lime marks the better number, where one is better.`,
    /** A fact we don't have. */
    unknown: 'Unknown',
    /** The name of a group of rows, and of its first row. */
    ourElo: 'Our Elo',
    ufcRanking: 'UFC ranking',
    ufcRankingHint: 'For reference. It never feeds our Elo.',
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'Not ranked',
    record: 'Record',
    proRecord: 'Professional record',
    body: 'Body',
    bodyNote: 'No better or worse here',
    averageNote: 'UFC, Contender Series and Road to UFC fights on this site',
    landed: 'Significant strikes landed per minute',
    moreIsBetter: 'More is better',
    absorbed: 'Significant strikes taken per minute',
    fewerIsBetter: 'Fewer is better',
    accuracy: 'Significant strikes that land',
    ofThrown: 'Of the ones thrown',
    takedowns: 'Takedowns per 15 minutes',
    control: 'Time in control',
    ofFight: 'Of the fight',
  },
  sourcesBox: {
    title: 'How we know',
  },
};
