import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('it');
const list = (items: readonly string[]) => items.join(', ');

/** Before "1", "8", "11" and "80" to "89" the article loses its vowel: "all'8 mag 2026", "all'80%". */
const al = (text: string) => (/^(1|11|8\d*)(\D|$)/.test(text) ? `all'${text}` : `al ${text}`);

/** "nei pesi leggeri", "nel pound for pound maschile"; any other list goes in brackets. */
const inDivision = (division: string) =>
  /^pesi /i.test(division)
    ? `nei ${division.toLowerCase()}`
    : /^pound /i.test(division)
      ? `nel ${division.toLowerCase()}`
      : `(${division})`;

/** "Titolo dei pesi leggeri". */
const titleOf = (division: string) =>
  /^pesi /i.test(division) ? `Titolo dei ${division.toLowerCase()}` : `Titolo ${division}`;

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  common: {
    ourElo: 'Il nostro Elo',
    ourAiJudge: 'Il nostro giudice IA',
    latestFights: 'Ultimi incontri',
    round: (round: number) => `Round ${round}`,
    roundShort: (round: number) => `R${round}`,
    percent: (value: number) => `${value}%`,
    rankAt: (rank: number, division: string) => `N. ${rank} ${inDivision(division)}`,
    of: (part: number | string, whole: number | string) => `${part} su ${whole}`,
    showOther: (count: number) => `Mostra gli altri ${count}`,
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Sottomissione',
      decision: 'Decisione',
      dq: 'Squalifica',
    },
    stats: {
      head: 'Colpi alla testa',
      body: 'Colpi al corpo',
      leg: 'Colpi alle gambe',
      takedowns: 'Takedown',
    },
  },
  divisionTop: {
    fullRanking: (division: string) => `Ranking completo ${division.toLowerCase()}`,
    all: 'Tutti',
    leadsBy: (points: number) => `Il n. 1 è avanti di <b>${points}</b>`,
  },
  endingBars: {
    fights: 'Incontri',
    decisions: 'Giudici',
  },
  eventList: {
    byYear: 'Eventi per anno',
  },
  fightElo: {
    title: 'Cosa ha fatto al nostro Elo',
    intro:
      'Un risultato a sorpresa muove di più il numero, e lo stesso fa una vittoria netta. <link>Come funziona</link>',
    fromTo: (before: number, after: number) => `da ${before} a ${after}`,
    wholeNight:
      "Quella sera c'è stato più di un incontro, quindi questa è la variazione di tutta la serata.",
  },
  fightList: {
    heading: (division: string, isTitle: boolean, how: string) =>
      `${isTitle ? titleOf(division) : division}. ${how}`,
    eventOn: (event: string, day: string) => `${event}, ${day}`,
    aiCard: (card: string) => `Il nostro giudice IA: <b>${card}</b>`,
    differentWinner: 'Esito diverso',
  },
  fightResults: {
    official: 'Risultato ufficiale',
    wins: (name: string) => `Vince ${name}`,
    ended: (how: string, totals: string | null) => (totals ? `${how}: ${totals}` : how),
    aiWhenItEnded: 'Il nostro giudice IA al momento dello stop',
    closest: (percent: number, close: boolean) =>
      `Round più equilibrato: ${close ? 'solo ' : ''}${percent}% di sicurezza`,
  },
  fightStrip: {
    lean: (name: string, percent: number, judgesHad: string | null) =>
      `${name}, ${percent}% di sicurezza${judgesHad ? `. La maggior parte dei giudici ha scelto ${judgesHad}` : ''}`,
  },
  fightTotals: {
    stat: 'Statistica',
    significant: 'Colpi significativi',
    knockdowns: 'Knockdown',
    submissionAttempts: 'Tentativi di sottomissione',
    control: 'Tempo di controllo',
    groundTime: 'Tempo a terra',
  },
  groupIndex: {
    intro: 'Con il numero di fighter su questo sito.',
  },
  groupView: {
    allCountries: 'Tutti i paesi',
    allTeams: 'Tutti i team',
    place: (place: number) => `N. ${place}`,
    countryToday: (points: number) =>
      `tra i paesi oggi, con ${points} ${points === 1 ? 'punto' : 'punti'}`,
    teamToday: (points: number) =>
      `tra i team oggi, con ${points} ${points === 1 ? 'punto' : 'punti'}`,
    fightsWon: 'di incontri vinti',
    winsAndLosses: (draws: boolean) => `vittorie e sconfitte${draws ? ', pareggi per ultimi' : ''}`,
    titleFights: 'negli incontri per il titolo',
    inTop: (top: number) => `nella nostra top ${top} di una categoria`,
    amongBest: (men: number, women: number) =>
      `tra i ${men} migliori uomini e le ${women} migliori donne di sempre`,
    fighters: () => 'fighter su questo sito',
    recordNote:
      'Il record conta solo gli incontri in cui sappiamo che il fighter si allenava qui. Gli altri numeri usano il team più recente indicato per ogni fighter.',
    noRecordNote:
      "Non sappiamo in quali anni i fighter si allenavano qui, quindi non c'è un record. Gli elenchi usano il team più recente indicato per ogni fighter.",
    rankedToday: 'Nel ranking oggi',
    nobodyRanked: (name: string) => `${name}: in questo momento nessuno nei nostri ranking.`,
    activeByElo: (through: string | null) =>
      `Fighter UFC in attività secondo il nostro Elo${through ? `, incontri fino ${al(through)}` : ''}.`,
    bestEver: 'I migliori di sempre',
    everyone: 'Tutti i nomi in elenco',
    byPeak: (team: boolean) =>
      `In base all'Elo più alto raggiunto da ogni fighter subito dopo un incontro. Conta chiunque, in attività o no${team ? ', anche quando quella serata è arrivata prima o dopo questa palestra' : ''}.`,
    men: (count: number) => `Uomini <count>(${number(count)})</count>`,
    women: (count: number) => `Donne <count>(${number(count)})</count>`,
    showTop: (count: number) => `Mostra i primi ${count}`,
    showAll: (count: number) => `Mostra tutti (${count})`,
    afterEvent: (event: string, day: string) => `Dopo ${event}, ${day}`,
  },
  latestFights: {
    recentFirst: (name: string) => `${name}, dal più recente`,
    none: 'Nessun incontro in archivio.',
    against: {
      win: (name: string) => `Vittoria su ${name}`,
      loss: (name: string) => `Sconfitta con ${name}`,
      draw: (name: string) => `Pareggio con ${name}`,
      no_contest: (name: string) => `No contest con ${name}`,
    },
    title: 'Titolo',
  },
  rankingList: {
    ourRanking: 'Il nostro ranking',
    ufcRanking: 'Ranking UFC',
    lastFight: 'Ultimo incontro',
    lastFightAndYears: 'Ultimo incontro, ultimi 3 anni',
    notInTop: 'Fuori dalla top 15 UFC',
  },
  roundPanel: {
    control: 'Controllo',
    aiVerdict: (name: string | null, percent: number, factors: readonly string[]) =>
      `${
        name
          ? `Il nostro giudice IA l'ha dato a <b>${name}</b>`
          : 'Per il nostro giudice IA è finito <b>in parità</b>'
      }, ed era sicuro ${al(`${percent}%`)}.${factors.length > 0 ? ` Cosa ha pesato di più: ${list(factors)}.` : ''}`,
    cutShort:
      'I giudici danno un punteggio solo ai round che arrivano alla fine, quindi questo non ne ha.',
    notScored:
      'Il nostro giudice IA non ha valutato questo round. Gli servono statistiche complete e round da cinque minuti con le regole di oggi.',
    of: (name: string) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Tentativi di takedown, minuto per minuto',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Riuscito',
    stopped: 'Fermato',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed: number, tried: number) => `Riusciti ${landed} su ${tried}`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'Nessun tentativo',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time: string) => `L'incontro è finito a ${time}`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time: string, name: string, landed: boolean) =>
      `${time} ${name}, ${landed ? 'riuscito' : 'fermato'}`,
    /** The same for screen readers. */
    attempt: (time: string, name: string, landed: boolean) =>
      `${time}: ${name}, ${landed ? 'riuscito' : 'fermato'}`,
  },
  scorecards: {
    even: 'Pari',
    judge: 'Giudice',
    total: 'Totale',
    howSure: 'Quanto è sicuro',
  },
  teamFights: {
    title: 'Come sono andati i suoi incontri',
    intro: (total: number, first: string, last: string, team: string) =>
      `${number(total)} ${total === 1 ? 'incontro' : 'incontri'} dal ${first} al ${last}, solo quelli in cui sappiamo che il fighter si allenava con ${team}.`,
    howTheyEnded: 'Come sono finiti',
    method: 'Metodo',
    won: 'Vinti',
    lost: 'Persi',
    runsHigh:
      "Non conosciamo il team in ogni incontro, e lo conosciamo più spesso per i fighter famosi, che vincono un po' di più. Quindi questi numeri sono un po' gonfiati. Un fighter che si allenava in due palestre conta per entrambe.",
    biggestWins: 'Le vittorie più pesanti',
    byOpponentElo: "In base all'Elo dell'avversario quella sera.",
    whoWonMost: 'Chi ha vinto di più qui',
    whileHere: (team: string) =>
      `Vittorie e sconfitte nel periodo con ${team}, non in tutta la carriera.`,
    showMore: (count: number) => `Mostra altri ${count}`,
    row: {
      win: (fighter: string, opponent: string) => `<b>${fighter}</b> ha battuto ${opponent}`,
      loss: (fighter: string, opponent: string) => `<b>${fighter}</b> ha perso con ${opponent}`,
      draw: (fighter: string, opponent: string) =>
        `<b>${fighter}</b> ha pareggiato con ${opponent}`,
      no_contest: (fighter: string, opponent: string) => `<b>${fighter}</b> vs. ${opponent}`,
    },
    where: (how: string, event: string, isTitle: boolean, day: string) =>
      `${how}. ${event}${isTitle ? ' (incontro per il titolo)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'I team negli anni',
    intro:
      'Le palestre di cui conosciamo gli anni. Un fighter può allenarsi in più di una nello stesso periodo.',
    stay: (gym: string, years: string) => `${gym}, ${years}`,
    alsoListed: (gyms: readonly string[]) => `Indicate anche, senza anni: ${list(gyms)}.`,
  },
};
