import type { Messages } from '..';

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: 'nuestro Elo',
    highestElo: 'Elo más alto',
    ourRanking: 'Nuestro ranking',
    /** A place in a ranking. */
    rank: (rank) => `N.º ${rank}`,
    /** A place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank, division) => `N.º ${rank} en ${division.toLowerCase()}`,
    notRanked: 'Fuera del ranking',
    /** The label of a record in one promotion: "In the UFC". */
    inPromotion: (promotion) => (promotion === 'UFC' ? 'En la UFC' : `En ${promotion}`),
    born: 'Nacimiento',
    height: 'Estatura',
    reach: 'Alcance',
    stance: 'Guardia',
    /** A reach, in inches. */
    inches: (inches) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole) => `${whole}%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: 'Decisión',
      koTko: 'KO/TKO',
      submission: 'Sumisión',
      disqualification: 'Descalificación',
    },
    averageFight: 'En una pelea promedio',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: 'Nuestro N.º 1',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: 'Última pelea por el título',
    /** Between the two names of a matchup. */
    versus: 'vs.',
  },
  careerList: {
    /** Column headers. */
    opponent: 'Rival',
    howAndWhere: 'Cómo y dónde',
    points: 'Puntos',
    eloAfter: 'Elo después',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo) => `Elo ${elo} esa noche`,
    /** A badge on a title fight: keep it short. */
    title: 'Título',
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
          : `${method ? 'round' : 'Round'} ${round}${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event, day) => (event ? `${event}, ${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card) => `Nuestro juez de IA: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: 'Otro ganador',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name, teams) => `${name} entrenaba en ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before, after) => `<sr>, de ${before} a </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 before the next". */
    beforeNext: (change) => `${change} antes de la siguiente`,
    /** Opens the reason for the points: "Why +45". `<sr>` is only for screen readers. */
    why: (change, opponent) => `Por qué ${change}<sr> contra ${opponent}</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'Round por round',
    seeFight: 'Ver la pelea',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link, opponent, day) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'Primer peleador',
    second: 'Segundo peleador',
    submit: 'Comparar',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: 'Fila de arriba: nuestro N.º 1. Fila de abajo: la última pelea por el título.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: { win: 'Victoria', loss: 'Derrota', draw: 'Empate', noContest: 'Sin resultado' },
    /**
     * A shaded stretch of the chart: "Lightweight title, Jun 1, 2024 to Jun 28, 2025", or "..., since May 9,
     * 2026" while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division, from, to) =>
      `Título de ${division.toLowerCase()}, ${to ? `del ${from} al ${to}` : `desde el ${from}`}`,
    chartIntro: 'Nuestro Elo justo después de cada pelea. Elige un punto para ver esa noche.',
    mostWon: 'Más puntos ganados',
    mostLost: 'Más puntos perdidos',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent, day) => `vs. ${opponent}, ${day}`,
    shaded:
      'Sombreado: desde una victoria en pelea por el título hasta que alguien más ganó una en esa división. Los cinturones dejados vacantes o retirados no están en nuestros datos.',
    bestWins: 'Mejores victorias',
    bestWinsIntro: (name) =>
      `Los rivales más fuertes a los que ${name} les ganó, según el Elo que tenían esa noche.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how, day) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: 'Elo esa noche',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws) => `Récord<sr>, victorias primero${draws ? ' y empates al final' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count) => (count === 1 ? 'Última' : `Últimas ${count}`),
    teams: (count) => (count > 1 ? 'Equipos' : 'Equipo'),
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo, day) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: 'golpes significativos conectados por minuto',
    ofThrown: (percent) => `${percent}% de los lanzados`,
    absorbed: 'golpes significativos recibidos por minuto',
    takedowns: 'derribos cada 15 minutos',
    ofTried: (percent) => `${percent}% de los intentados`,
    /** Under a percentage: "45% of the time in control of the opponent". */
    control: 'del tiempo controlando al rival',
    intro: (minutes) =>
      `Con ${minutes} minutos de peleas en este sitio. Un golpe significativo es cualquier golpe a distancia, más los golpes fuertes en el clinch y en el piso.`,
    endings: 'Cómo terminaron las peleas',
    /** Column headers. */
    method: 'Método',
    won: 'Ganadas',
    lost: 'Perdidas',
    legend: 'Lima: ganadas. Contorno: perdidas. Solo las peleas de este sitio.',
    agreement: (same, decisions) =>
      `Nuestro juez de IA eligió al mismo ganador que los jueces oficiales en <b>${same} de ${decisions}</b> ${decisions === 1 ? 'decisión' : 'decisiones'}.`,
  },
  fighterMap: {
    title: 'Dónde ocurre ese control',
    more: (name) => `Las peleas de ${name} van al suelo más que la mayoría.`,
    less: (name) => `Las peleas de ${name} van al suelo menos que la mayoría.`,
    same: (name) => `Las peleas de ${name} van al suelo tanto como las de los demás.`,
    controls: (name, time, average) =>
      `En una pelea de 15 minutos, ${name} controla ${time}. La media es ${average}.`,
    places: 'Dónde ocurren las peleas',
    percent: (share) => `${share}%`,
    place: { distance: 'Distancia', clinch: 'Clinch', ground: 'Suelo' },
    averagePlaces: (distance, clinch, ground) =>
      `Media: ${distance}% a distancia, ${clinch}% en el clinch, ${ground}% en el suelo.`,
    byPosition: 'Tiempo de control, por posición',
    position: {
      halfGuard: 'Media guardia',
      back: 'Espalda',
      guard: 'Guardia',
      side: 'Control lateral',
      mount: 'Montada',
      ground: 'Otras en el suelo',
      clinch: 'Clinch',
    },
    positionNote: 'Minutos cada 15 de pelea. La raya marca la media.',
    strikes: 'Dónde entran los golpes significativos',
    target: { head: 'Cabeza', body: 'Cuerpo', leg: 'Piernas' },
    average: (value) => `Media: ${value}`,
    alike: (name) => `¿Quién pelea como ${name}?`,
    closestStar: (name) => `Entre las estrellas, ${name} es quien más se parece`,
    closest: (name) => `${name} es quien más se parece`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a, b) => `${a} vs. ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division, a, b) => `${division} · N.º ${a} vs. N.º ${b} en nuestro ranking`,
    /** Under a name: "No. 3 at Lightweight", "Not ranked at Lightweight", "Not ranked". */
    place: (rank, division) =>
      [rank ? `N.º ${rank}` : 'Fuera del ranking', division && `en ${division.toLowerCase()}`]
        .filter(Boolean)
        .join(' '),
    compareOthers: 'Comparar otros dos',
    favors: 'A quién favorece nuestro Elo',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name, elo) => `<sr>de probabilidad para </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count) => (count === 1 ? 'Quién aparece en esta nota' : 'Peleadores en esta nota'),
    ranked: (rank, division, champion) =>
      `${champion ? 'Con el cinturón de la UFC. ' : ''}N.º ${rank} en ${division.toLowerCase()} en nuestro ranking`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: 'Récord y todas las peleas',
  },
  reignList: {
    /** Column headers. */
    years: 'Años',
    bestElo: 'Mejor Elo',
    widestLead: 'Mayor ventaja',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: 'Última pelea por el título:',
    /** What a screen reader calls the list. */
    label: (division) => `${division}: cada N.º 1`,
    yearCount: (years) => (years === 1 ? '1 año' : `${years} años`),
    points: (points) => `${points} ${points === 1 ? 'punto' : 'puntos'}`,
    /** A badge on three years or more as our No. 1; short. */
    era: 'Era',
    /** The years of a spell as our No. 1, in words. */
    span: (from, to) => (from === to ? String(from) : `${from} a ${to}`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name, span) => `Ver cada año de ${name}, ${span}`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name, span) => `${name}, ${span}, año por año`,
    year: 'Año',
    elo: 'Elo',
    lead: 'Ventaja sobre nuestro N.º 2',
    endOf: (year) => `Cierre de ${year}`,
    noTitleFight: 'Aún sin pelea por el título',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: 'El mismo nombre',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: 'Cargando peleas',
    fighters: 'Cargando peleadores',
  },
  sideBySide: {
    title: 'Cara a cara',
    intro: (a, b) =>
      `${a} a la izquierda, ${b} a la derecha. El lima marca el mejor número, cuando uno es mejor.`,
    /** A fact we don't have. */
    unknown: 'Sin dato',
    /** The name of a group of rows, and of its first row. */
    ourElo: 'Nuestro Elo',
    ufcRanking: 'Ranking UFC',
    ufcRankingHint: 'Como referencia. Nunca alimenta nuestro Elo.',
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'Fuera del ranking',
    record: 'Récord',
    proRecord: 'Récord profesional',
    body: 'Físico',
    bodyNote: 'Aquí no hay mejor ni peor',
    averageNote: 'Peleas de la UFC, el Contender Series y Road to UFC en este sitio',
    landed: 'Golpes significativos conectados por minuto',
    moreIsBetter: 'Más es mejor',
    absorbed: 'Golpes significativos recibidos por minuto',
    fewerIsBetter: 'Menos es mejor',
    accuracy: 'Golpes significativos que conecta',
    ofThrown: 'De los lanzados',
    takedowns: 'Derribos cada 15 minutos',
    control: 'Tiempo en control',
    ofFight: 'De la pelea',
  },
  sourcesBox: {
    title: 'Cómo lo sabemos',
  },
};
