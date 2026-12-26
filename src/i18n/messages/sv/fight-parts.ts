import { plural } from '@/core/format';
import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('sv');
const list = (items: readonly string[]) => items.join(', ');
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "i lättvikt", "i damernas flugvikt", "i catchweight". */
const inDivision = (division: string) => `i ${lower(division)}`;

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: 'Vår Elo',
    ourAiJudge: 'Vår AI-domare',
    latestFights: 'Senaste matcherna',
    round: (round) => `Rond ${round}`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round) => `R${round}`,
    percent: (value) => `${value}\u00a0%`,
    /** A fighter's place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank, division) => `Nr\u00a0${rank} ${inDivision(division)}`,
    /** A part of a whole: "3 of 7" takedowns, "1:20 of 5:00" on the ground. */
    of: (part, whole) => `${part} av ${whole}`,
    /** The link that opens the rest of a list. */
    showOther: (count) => `Visa de övriga ${count}`,
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Submission',
      decision: 'Domslut',
      dq: 'Diskvalificering',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: 'Slag mot huvudet',
      body: 'Slag mot kroppen',
      leg: 'Slag mot benen',
      takedowns: 'Nedtagningar',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division) => `Hela rankingen ${inDivision(division)}`,
    all: 'Alla',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (points) => `Ettan leder med <b>${points}</b>`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: 'Matcher',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: 'Domare',
  },
  eventList: {
    byYear: 'Galor per år',
  },
  fightElo: {
    title: 'Vad den gjorde med vår Elo',
    /** `<link>` wraps the words that link to the page about the method. */
    intro:
      'Ett överraskande resultat flyttar siffran mer, och det gör en tydlig vinst också. <link>Så funkar det</link>',
    /** The Elo before and after the fight. */
    fromTo: (before, after) => `${before} till ${after}`,
    wholeNight:
      'Det gick mer än en match den kvällen, så det här är förändringen för hela kvällen.',
  },
  fightList: {
    /** The top line of a fight: "Lightweight title. Submission in round 2". `how` already starts with a capital. */
    heading: (division, isTitle, how) =>
      `${isTitle ? `Titelmatch ${inDivision(division)}` : division}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event, day) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card) => `Vår AI-domare: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: 'Annan vinnare',
  },
  fightResults: {
    official: 'Officiellt resultat',
    wins: (name) => `${name} vinner`,
    /** How it ended, with the judges' totals when there are any: "Unanimous decision: 30–27, 29–28, 29–28". */
    ended: (how, totals) => (totals ? `${how}: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: 'Vår AI-domare när matchen tog slut',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent, close) => `Jämnaste ronden: ${close ? 'bara ' : ''}${percent}\u00a0% säker`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name, percent, judgesHad) =>
      `${name}, ${percent}\u00a0% säker${judgesHad ? `. De flesta domarna hade ${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'Statistik',
    significant: 'Signifikanta slag',
    knockdowns: 'Knockdowns',
    submissionAttempts: 'Submissionsförsök',
    control: 'Kontrolltid',
    groundTime: 'Tid på marken',
  },
  groupIndex: {
    intro: 'Med antalet fighters på den här sajten.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'Alla länder',
    allTeams: 'Alla team',
    /** A big value: the place in our table of countries or teams. */
    place: (place) => `Nr\u00a0${place}`,
    /** The label under the place: "No. 3" + "country today, with 40 points". */
    countryToday: (points) => `bland länderna i dag, med ${points} poäng`,
    teamToday: (points) => `bland teamen i dag, med ${points} poäng`,
    /** The label under a percentage. */
    fightsWon: 'av matcherna vunna',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws) => `vinster och förluster${draws ? ', oavgjorda sist' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'i titelmatcher',
    /** The label under a number of fighters. */
    inTop: (top) => `i vår topp ${top} i en viktklass`,
    amongBest: (men, women) =>
      `bland de ${men} bästa herrarna och de ${women} bästa damerna någonsin`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: (count) =>
      plural('sv', count, {
        one: 'fighter på den här sajten',
        other: 'fighters på den här sajten',
      }),
    recordNote:
      'Facit räknar bara matcherna där vi vet att fightern tränade här. De andra siffrorna använder det senaste teamet som anges för varje fighter.',
    noRecordNote:
      'Vi vet inte vilka år fightrarna tränade här, så det finns inget facit. Listorna använder det senaste teamet som anges för varje fighter.',
    rankedToday: 'Rankade i dag',
    /** `name` is the country or the team. */
    nobodyRanked: (name) => `Ingen från ${name} är med i våra rankingar just nu.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through) =>
      `Aktiva UFC-fighters enligt vår Elo${through ? `, matcher till och med ${through}` : ''}.`,
    bestEver: 'De bästa någonsin',
    everyone: 'Alla som listas här',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team) =>
      `Efter den högsta Elo som varje fighter nådde direkt efter en match. Alla räknas, aktiva eller inte${team ? ', även när den kvällen kom före eller efter tiden på det här gymmet' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count) => `Herrar <count>(${number(count)})</count>`,
    women: (count) => `Damer <count>(${number(count)})</count>`,
    showTop: (count) => `Visa topp ${count}`,
    showAll: (count) => `Visa alla ${count}`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event, day) => `Efter ${event}, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name) => `${name}, senaste först`,
    none: 'Inga matcher i vår data.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name) => `Vann mot ${name}`,
      loss: (name) => `Förlorade mot ${name}`,
      draw: (name) => `Oavgjort mot ${name}`,
      no_contest: (name) => `No contest mot ${name}`,
    },
    /** A badge on a title fight. */
    title: 'Titel',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: 'Vår ranking',
    ufcRanking: 'UFC:s ranking',
    lastFight: 'Senaste matchen',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: 'Senaste matchen, senaste 3 åren',
    notInTop: 'Inte i UFC:s topp 15',
  },
  roundPanel: {
    control: 'Kontroll',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name, percent, factors) =>
      `Vår AI-domare gav den till <b>${name ?? 'ingen av dem'}</b> och var ${percent}\u00a0% säker.${factors.length > 0 ? ` Det som vägde tyngst: ${list(factors)}.` : ''}`,
    cutShort: 'Domarna dömer bara ronder som går tiden ut, så den här har ingen poäng.',
    notScored:
      'Vår AI-domare dömde inte den här ronden. Den behöver fullständig statistik och femminutersronder enligt dagens regler.',
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Nedtagningsförsök, minut för minut',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Lyckad',
    stopped: 'Stoppad',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed, tried) => `Lyckades med ${landed} av ${tried}`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'Inga försök',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time) => `Matchen tog slut vid ${time}`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time, name, landed) => `${time} ${name}, ${landed ? 'lyckad' : 'stoppad'}`,
    /** The same for screen readers. */
    attempt: (time, name, landed) => `${time}: ${name}, ${landed ? 'lyckad' : 'stoppad'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: 'Lika',
    /** Column header: the name of the judge. */
    judge: 'Domare',
    total: 'Totalt',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'Hur säker den är',
  },
  teamFights: {
    title: 'Hur det gick i matcherna',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total, first, last, team) =>
      `${number(total)} ${plural('sv', total, { one: 'match', other: 'matcher' })} från ${first} till ${last}, bara de där vi vet att fightern tränade på ${team}.`,
    howTheyEnded: 'Hur de slutade',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: 'Metod',
    won: 'Vunna',
    lost: 'Förlorade',
    runsHigh:
      'Vi känner inte till teamet i varje match, och vi känner oftare till det för kända fighters, som vinner lite mer. Därför ligger de här siffrorna lite högt. En fighter som tränade på två gym räknas för båda.',
    biggestWins: 'Största vinsterna',
    byOpponentElo: 'Efter motståndarens Elo den kvällen.',
    whoWonMost: 'Vem som vann mest här',
    whileHere: (team) => `Vinster och förluster under tiden på ${team}, inte hela karriären.`,
    showMore: (count) => `Visa ${count} till`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter, opponent) => `<b>${fighter}</b> vann mot ${opponent}`,
      loss: (fighter, opponent) => `<b>${fighter}</b> förlorade mot ${opponent}`,
      draw: (fighter, opponent) => `<b>${fighter}</b> gick oavgjort mot ${opponent}`,
      no_contest: (fighter, opponent) => `<b>${fighter}</b> vs. ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how, event, isTitle, day) =>
      `${how}. ${event}${isTitle ? ' (titelmatch)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'Team genom åren',
    intro: 'Gymmen vi har årtal för. En fighter kan träna på fler än ett samtidigt.',
    /** The tooltip of a bar: the gym and its years ("Since 2019", "2012 to 2015"). */
    stay: (gym, years) => `${gym}, ${years}`,
    alsoListed: (gyms) => `Anges också, utan årtal: ${list(gyms)}.`,
  },
};
