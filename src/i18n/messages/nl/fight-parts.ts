import { plural } from '@/core/format';
import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('nl');
const list = (items: readonly string[]) => items.join(', ');
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "in het lichtgewicht"; a list that isn't a weight class reads "in catchweight". */
const inDivision = (division: string) =>
  /gewicht/i.test(division) ? `in het ${lower(division)}` : `in ${lower(division)}`;
const points = (n: number) => `${n} ${plural('nl', n, { one: 'punt', other: 'punten' })}`;

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: 'Onze Elo',
    ourAiJudge: 'Ons AI-jurylid',
    latestFights: 'Laatste gevechten',
    round: (round: number) => `Ronde ${round}`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round: number) => `R${round}`,
    percent: (value: number) => `${value}%`,
    /** A fighter's place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `Nr. ${rank} ${inDivision(division)}`,
    /** A part of a whole: "3 of 7" takedowns, "1:20 of 5:00" on the ground. */
    of: (part: number | string, whole: number | string) => `${part} van ${whole}`,
    /** The link that opens the rest of a list. */
    showOther: (count: number) => `Toon de andere ${count}`,
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Submission',
      decision: 'Beslissing',
      dq: 'Diskwalificatie',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: 'Treffers op het hoofd',
      body: 'Treffers op het lichaam',
      leg: 'Treffers op de benen',
      takedowns: 'Takedowns',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division: string) => `Volledige ranglijst ${inDivision(division)}`,
    all: 'Alles',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (lead: number) => `Nr. 1 staat <b>${lead}</b> voor`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: 'Gevechten',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: 'Jury',
  },
  eventList: {
    byYear: 'Evenementen per jaar',
  },
  fightElo: {
    title: 'Wat het met onze Elo deed',
    /** `<link>` wraps the words that link to the page about the method. */
    intro:
      'Een verrassend resultaat verschuift het getal meer, en een duidelijke zege ook. <link>Hoe het werkt</link>',
    /** The Elo before and after the fight. */
    fromTo: (before: number, after: number) => `${before} naar ${after}`,
    wholeNight:
      'Er was die avond meer dan één gevecht, dus dit is de verandering over de hele avond.',
  },
  fightList: {
    /** The top line of a fight: "Lightweight title. Submission in round 2". `how` already starts with a capital. */
    heading: (division: string, isTitle: boolean, how: string) =>
      `${division}${isTitle ? ', titelgevecht' : ''}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event: string, day: string) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card: string) => `Ons AI-jurylid: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: 'Andere winnaar',
  },
  fightResults: {
    official: 'Officiële uitslag',
    wins: (name: string) => `${name} wint`,
    /** How it ended, with the judges' totals when there are any: "Unanimous decision: 30–27, 29–28, 29–28". */
    ended: (how: string, totals: string | null) => (totals ? `${how}: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: 'Ons AI-jurylid toen het eindigde',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent: number, close: boolean) =>
      `Krapste ronde: ${close ? 'maar ' : ''}${percent}% zeker`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name: string, percent: number, judgesHad: string | null) =>
      `${name}, ${percent}% zeker${judgesHad ? `. De meeste juryleden gaven de ronde aan ${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'Statistiek',
    significant: 'Significante treffers',
    knockdowns: 'Knockdowns',
    submissionAttempts: 'Submissionpogingen',
    control: 'Controletijd',
    groundTime: 'Tijd op de grond',
  },
  groupIndex: {
    intro: 'Met het aantal vechters op deze site.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'Alle landen',
    allTeams: 'Alle teams',
    /** A big value: the place in our table of countries or teams. */
    place: (place: number) => `Nr. ${place}`,
    /** The label under the place: "No. 3" + "country today, with 40 points". */
    countryToday: (total: number) => `land vandaag, met ${points(total)}`,
    teamToday: (total: number) => `team vandaag, met ${points(total)}`,
    /** The label under a percentage. */
    fightsWon: 'van de gevechten gewonnen',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws: boolean) =>
      `zeges en nederlagen${draws ? ', gelijke spelen als laatste' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'in titelgevechten',
    /** The label under a number of fighters. */
    inTop: (top: number) => `in onze top ${top} van een divisie`,
    amongBest: (men: number, women: number) =>
      `bij de ${men} beste mannen en ${women} beste vrouwen ooit`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: (count: number): string =>
      plural('nl', count, { one: 'vechter op deze site', other: 'vechters op deze site' }),
    recordNote:
      'Het record telt alleen de gevechten waarvan we weten dat de vechter hier trainde. De andere cijfers gebruiken het laatst bekende team van elke vechter.',
    noRecordNote:
      'We weten niet in welke jaren de vechters hier trainden, dus er is geen record. De lijsten gebruiken het laatst bekende team van elke vechter.',
    rankedToday: 'Vandaag op de ranglijst',
    /** `name` is the country or the team. */
    nobodyRanked: (name: string) => `Niemand van ${name} staat nu op onze ranglijsten.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through: string | null) =>
      `Actieve UFC-vechters volgens onze Elo${through ? `, gevechten tot en met ${through}` : ''}.`,
    bestEver: 'De besten ooit',
    everyone: 'Iedereen die hier staat',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team: boolean) =>
      `Op de hoogste Elo die elke vechter direct na een gevecht bereikte. Iedereen telt mee, actief of niet${team ? ', ook als die avond voor of na de tijd bij deze gym viel' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count: number) => `Mannen <count>(${number(count)})</count>`,
    women: (count: number) => `Vrouwen <count>(${number(count)})</count>`,
    showTop: (count: number) => `Toon de top ${count}`,
    showAll: (count: number) => `Toon alle ${count}`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event: string, day: string) => `Na ${event}, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name: string) => `${name}, de meest recente eerst`,
    none: 'Geen gevechten bekend.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name: string) => `Won van ${name}`,
      loss: (name: string) => `Verloor van ${name}`,
      draw: (name: string) => `Gelijkspel tegen ${name}`,
      no_contest: (name: string) => `No contest tegen ${name}`,
    },
    /** A badge on a title fight. */
    title: 'Titel',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: 'Onze ranglijst',
    ufcRanking: 'UFC-ranglijst',
    lastFight: 'Laatste gevecht',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: 'Laatste gevecht, laatste 3 jaar',
    notInTop: 'Niet in de top 15 van de UFC',
  },
  roundPanel: {
    control: 'Controle',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name: string | null, percent: number, factors: readonly string[]) =>
      `Ons AI-jurylid gaf de ronde aan <b>${name ?? 'geen van beide vechters'}</b> en was ${percent}% zeker.${factors.length > 0 ? ` Wat het zwaarst woog: ${list(factors)}.` : ''}`,
    cutShort: 'Juryleden scoren alleen rondes die worden uitgevochten, dus deze heeft geen score.',
    notScored:
      'Ons AI-jurylid heeft deze ronde niet gescoord. Het heeft complete statistieken nodig en rondes van vijf minuten onder de huidige regels.',
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name: string) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Takedownpogingen, minuut voor minuut',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Gelukt',
    stopped: 'Afgeweerd',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed: number, tried: number) => `${landed} van ${tried} gelukt`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'Geen pogingen',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time: string) => `Het gevecht eindigde op ${time}`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time: string, name: string, landed: boolean) =>
      `${time} ${name}, ${landed ? 'gelukt' : 'afgeweerd'}`,
    /** The same for screen readers. */
    attempt: (time: string, name: string, landed: boolean) =>
      `${time}: ${name}, ${landed ? 'gelukt' : 'afgeweerd'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: 'Gelijk',
    /** Column header: the name of the judge. */
    judge: 'Jurylid',
    total: 'Totaal',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'Hoe zeker het is',
  },
  teamFights: {
    title: 'Hoe de gevechten verliepen',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total: number, first: string, last: string, team: string) =>
      `${number(total)} ${plural('nl', total, { one: 'gevecht', other: 'gevechten' })} van ${first} tot ${last}, alleen die waarvan we weten dat de vechter bij ${team} trainde.`,
    howTheyEnded: 'Hoe ze eindigden',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: 'Manier',
    won: 'Gewonnen',
    lost: 'Verloren',
    runsHigh:
      'We kennen het team niet bij elk gevecht, en we kennen het vaker bij bekende vechters, die iets vaker winnen. Daardoor vallen deze cijfers een beetje hoog uit. Een vechter die bij twee gyms trainde telt voor allebei.',
    biggestWins: 'Grootste zeges',
    byOpponentElo: 'Op de Elo van de tegenstander die avond.',
    whoWonMost: 'Wie hier het meest won',
    whileHere: (team: string) =>
      `Zeges en nederlagen tijdens de tijd bij ${team}, niet de hele carrière.`,
    showMore: (count: number) => `Toon er nog ${count}`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter: string, opponent: string) => `<b>${fighter}</b> won van ${opponent}`,
      loss: (fighter: string, opponent: string) => `<b>${fighter}</b> verloor van ${opponent}`,
      draw: (fighter: string, opponent: string) =>
        `<b>${fighter}</b> kwam tot een gelijkspel tegen ${opponent}`,
      no_contest: (fighter: string, opponent: string) => `<b>${fighter}</b> vs. ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how: string, event: string, isTitle: boolean, day: string) =>
      `${how}. ${event}${isTitle ? ' (titelgevecht)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'Teams door de jaren',
    intro: 'De gyms waarvan we de jaren kennen. Een vechter kan bij meer dan één tegelijk trainen.',
    /** The tooltip of a bar: the gym and its years ("Since 2019", "2012 to 2015"). */
    stay: (gym: string, years: string) => `${gym}, ${years}`,
    alsoListed: (gyms: readonly string[]) => `Ook genoemd, zonder jaren: ${list(gyms)}.`,
  },
};
