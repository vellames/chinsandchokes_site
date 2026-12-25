import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('es');
const list = (items: readonly string[]) => items.join(', ');
const points = (n: number) => `${n} ${n === 1 ? 'punto' : 'puntos'}`;

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: 'Nuestro Elo',
    ourAiJudge: 'Nuestro juez de IA',
    latestFights: 'Últimas peleas',
    round: (round) => `Round ${round}`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round) => `R${round}`,
    percent: (value) => `${value}%`,
    /** A fighter's place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank, division) => `N.º ${rank} en ${division.toLowerCase()}`,
    /** A part of a whole: "3 of 7" takedowns, "1:20 of 5:00" on the ground. */
    of: (part, whole) => `${part} de ${whole}`,
    /** The link that opens the rest of a list. */
    showOther: (count) => `Ver ${count} más`,
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Sumisión',
      decision: 'Decisión',
      dq: 'Descalificación',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: 'Golpes a la cabeza',
      body: 'Golpes al cuerpo',
      leg: 'Golpes a las piernas',
      takedowns: 'Derribos',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division) => `Ranking completo de ${division.toLowerCase()}`,
    all: 'Ver todo',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (lead) => `El N.º 1 lleva <b>${lead}</b> de ventaja`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: 'Peleas',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: 'Jueces',
  },
  eventList: {
    byYear: 'Eventos por año',
  },
  fightElo: {
    title: 'Qué le hizo a nuestro Elo',
    /** `<link>` wraps the words that link to the page about the method. */
    intro:
      'Un resultado sorpresivo mueve más el número, y una victoria clara también. <link>Cómo funciona</link>',
    /** The Elo before and after the fight. */
    fromTo: (before, after) => `${before} a ${after}`,
    wholeNight: 'Hubo más de una pelea esa noche, así que este es el cambio de toda la noche.',
  },
  fightList: {
    /** The top line of a fight: "Lightweight title. Submission in round 2". `how` already starts with a capital. */
    heading: (division, isTitle, how) =>
      `${isTitle ? `Título de ${division.toLowerCase()}` : division}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event, day) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card) => `Nuestro juez de IA: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: 'Otro ganador',
  },
  fightResults: {
    official: 'Resultado oficial',
    wins: (name) => `Gana ${name}`,
    /** How it ended, with the judges' totals when there are any: "Unanimous decision: 30–27, 29–28, 29–28". */
    ended: (how, totals) => (totals ? `${how}: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: 'Nuestro juez de IA cuando terminó',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent, close) =>
      `Round más cerrado: ${close ? 'solo ' : ''}${percent}% de seguridad`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name, percent, judgesHad) =>
      `${name}, ${percent}% de seguridad${judgesHad ? `. La mayoría de los jueces se lo dio a ${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'Estadística',
    significant: 'Golpes significativos',
    knockdowns: 'Knockdowns',
    submissionAttempts: 'Intentos de sumisión',
    control: 'Tiempo de control',
    groundTime: 'Tiempo en el piso',
  },
  groupIndex: {
    intro: 'Con la cantidad de peleadores en este sitio.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'Todos los países',
    allTeams: 'Todos los equipos',
    /** A big value: the place in our table of countries or teams. */
    place: (place) => `N.º ${place}`,
    /** The label under the place: "No. 3" + "country today, with 40 points". */
    countryToday: (total) => `entre los países hoy, con ${points(total)}`,
    teamToday: (total) => `entre los equipos hoy, con ${points(total)}`,
    /** The label under a percentage. */
    fightsWon: 'de las peleas ganadas',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws) => `victorias y derrotas${draws ? ', empates al final' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'en peleas por el título',
    /** The label under a number of fighters. */
    inTop: (top) => `en nuestro top ${top} de alguna división`,
    amongBest: (men, women) =>
      `entre los ${men} mejores hombres y las ${women} mejores mujeres de la historia`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: (count) => (count === 1 ? 'peleador en este sitio' : 'peleadores en este sitio'),
    recordNote:
      'El récord cuenta solo las peleas de cuando sabemos que el peleador entrenaba aquí. Los demás números usan el último equipo registrado de cada peleador.',
    noRecordNote:
      'No sabemos en qué años entrenaron aquí los peleadores, así que no hay récord. Las listas usan el último equipo registrado de cada peleador.',
    rankedToday: 'En el ranking hoy',
    /** `name` is the country or the team. */
    nobodyRanked: (name) => `Nadie de ${name} está en nuestros rankings por ahora.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through) =>
      `Peleadores en actividad en la UFC según nuestro Elo${through ? `, con peleas hasta el ${through}` : ''}.`,
    bestEver: 'Los mejores de la historia',
    everyone: 'Todos los que aparecen aquí',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team) =>
      `Según el Elo más alto que cada peleador alcanzó justo después de una pelea. Cuenta a todos, en actividad o no${team ? ', incluso cuando esa noche fue antes o después de este gimnasio' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count) => `Hombres <count>(${number(count)})</count>`,
    women: (count) => `Mujeres <count>(${number(count)})</count>`,
    showTop: (count) => `Ver el top ${count}`,
    showAll: (count) => `Ver todo (${count})`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event, day) => `Después de ${event}, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name) => `${name}, de la más reciente a la más antigua`,
    none: 'Sin peleas registradas.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name) => `Venció a ${name}`,
      loss: (name) => `Perdió ante ${name}`,
      draw: (name) => `Empató con ${name}`,
      no_contest: (name) => `Sin resultado ante ${name}`,
    },
    /** A badge on a title fight. */
    title: 'Título',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: 'Nuestro ranking',
    ufcRanking: 'Ranking UFC',
    lastFight: 'Última pelea',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: 'Última pelea, últimos 3 años',
    notInTop: 'Fuera del top 15 de la UFC',
  },
  roundPanel: {
    control: 'Control',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name, percent, factors) =>
      `Nuestro juez de IA ${name ? `se lo dio a <b>${name}</b>` : 'no se lo dio a <b>ninguno de los dos</b>'}, con ${percent}% de seguridad.${factors.length > 0 ? ` Lo que más pesó: ${list(factors)}.` : ''}`,
    cutShort: 'Los jueces solo puntúan rounds que terminan, así que este no tiene puntuación.',
    notScored:
      'Nuestro juez de IA no puntuó este round. Necesita estadísticas completas y rounds de cinco minutos con las reglas de hoy.',
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Intentos de derribo, minuto a minuto',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Logrado',
    stopped: 'Frenado',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed: number, tried: number) => `Logró ${landed} de ${tried}`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'Ningún intento',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time: string) => `La pelea terminó a los ${time}`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time, name, landed) => `${time} ${name}, ${landed ? 'logrado' : 'frenado'}`,
    /** The same for screen readers. */
    attempt: (time, name, landed) => `${time}: ${name}, ${landed ? 'logrado' : 'frenado'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: 'Parejo',
    /** Column header: the name of the judge. */
    judge: 'Juez',
    total: 'Total',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'Qué tan seguro está',
  },
  teamFights: {
    title: 'Cómo le fue en sus peleas',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total, first, last, team) =>
      `${number(total)} ${total === 1 ? 'pelea' : 'peleas'} de ${first} a ${last}, solo aquellas en las que sabemos que el peleador entrenaba en ${team}.`,
    howTheyEnded: 'Cómo terminaron',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: 'Método',
    won: 'Ganadas',
    lost: 'Perdidas',
    runsHigh:
      'No sabemos el equipo en todas las peleas, y lo sabemos más seguido en los peleadores famosos, que ganan un poco más. Por eso estos números salen un poco altos. Un peleador que entrenó en dos gimnasios cuenta para los dos.',
    biggestWins: 'Mayores victorias',
    byOpponentElo: 'Según el Elo del rival esa noche.',
    whoWonMost: 'Quién ganó más aquí',
    whileHere: (team) => `Victorias y derrotas mientras entrenaba en ${team}, no toda la carrera.`,
    showMore: (count) => `Ver ${count} más`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter, opponent) => `<b>${fighter}</b> venció a ${opponent}`,
      loss: (fighter, opponent) => `<b>${fighter}</b> perdió ante ${opponent}`,
      draw: (fighter, opponent) => `<b>${fighter}</b> empató con ${opponent}`,
      no_contest: (fighter, opponent) => `<b>${fighter}</b> vs. ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how, event, isTitle, day) =>
      `${how}. ${event}${isTitle ? ' (pelea por el título)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'Equipos con los años',
    intro:
      'Los gimnasios de los que tenemos los años. Un peleador puede entrenar en más de uno al mismo tiempo.',
    /** The tooltip of a bar: the gym and its years ("Since 2019", "2012 to 2015"). */
    stay: (gym, years) => `${gym}, ${years}`,
    alsoListed: (gyms) => `También registrados, sin años: ${list(gyms)}.`,
  },
};
