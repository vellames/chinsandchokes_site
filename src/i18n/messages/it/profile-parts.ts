import type { Messages } from '..';

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** Before "1", "8", "11" and "80" to "89" the article loses its vowel: "l'8%", "dall'8 mag 2026". */
const elided = (text: string) => /^(1|11|8\d*)(\D|$)/.test(text);
const il = (text: string) => (elided(text) ? `l'${text}` : `il ${text}`);
const al = (text: string) => (elided(text) ? `all'${text}` : `al ${text}`);
const dal = (text: string) => (elided(text) ? `dall'${text}` : `dal ${text}`);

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

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  shared: {
    ourElo: 'il nostro Elo',
    highestElo: 'Elo più alto',
    ourRanking: 'Il nostro ranking',
    rank: (rank: number) => `N. ${rank}`,
    rankAt: (rank: number, division: string) => `N. ${rank} ${inDivision(division)}`,
    notRanked: 'Fuori ranking',
    inPromotion: (promotion: string) => `In ${promotion}`,
    born: 'Nascita',
    height: 'Altezza',
    reach: 'Allungo',
    stance: 'Guardia',
    inches: (inches: number) => `${inches}″`,
    percent: (whole: number) => `${whole}%`,
    methods: {
      decision: 'Decisione',
      koTko: 'KO/TKO',
      submission: 'Sottomissione',
      disqualification: 'Squalifica',
    },
    averageFight: 'In un incontro medio',
    ourNo1: 'Il nostro n. 1',
    lastTitleFight: 'Ultimo incontro titolato',
    versus: 'vs.',
  },
  careerList: {
    opponent: 'Avversario',
    howAndWhere: 'Come e dove',
    points: 'Punti',
    eloAfter: 'Elo dopo',
    opponentElo: (elo: number) => `Elo ${elo} quella sera`,
    title: 'Titolo',
    decision: (name: string) => capitalize(name),
    ending: (method: string | null, round: number | null, time: string | null) => {
      const when =
        round === null
          ? null
          : `${method ? 'round' : 'Round'} ${round}${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    where: (event: string | null, day: string) => (event ? `${event}, ${day}` : day),
    aiJudge: (card: string) => `Il nostro giudice IA: <card>${card}</card>`,
    differentWinner: 'Esito diverso',
    trainedAt: (name: string, teams: readonly string[]) =>
      `${name}, team all'epoca: ${teams.join(', ')}`,
    eloChange: (before: number, after: number) => `<sr>, da ${before} a </sr><elo>${after}</elo>`,
    beforeNext: (change: string) => `${change} prima del prossimo`,
    why: (change: string, opponent: string) => `Perché ${change}<sr> contro ${opponent}</sr>`,
    roundByRound: 'Round per round',
    seeFight: "Vedi l'incontro",
    linkLabel: (link: string, opponent: string, day: string) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'Primo fighter',
    second: 'Secondo fighter',
    submit: 'Confronta',
  },
  eraTimeline: {
    rows: "Riga sopra: il nostro n. 1. Riga sotto: l'ultimo incontro per il titolo.",
  },
  fighterCareer: {
    results: { win: 'Vittoria', loss: 'Sconfitta', draw: 'Pareggio', noContest: 'No contest' },
    /** Never "campione dal X al Y": see `en`. */
    titleStretch: (division: string, from: string, to: string | null) =>
      `${titleOf(division)}, ${to ? `${dal(from)} ${al(to)}` : dal(from)}`,
    chartIntro: 'Il nostro Elo subito dopo ogni incontro. Scegli un punto per vedere la serata.',
    mostWon: 'Più punti guadagnati',
    mostLost: 'Più punti persi',
    against: (opponent: string, day: string) => `vs. ${opponent}, ${day}`,
    shaded:
      'In evidenza: da una vittoria in un incontro per il titolo fino a quando qualcun altro ne ha vinto uno in quella categoria. Le cinture lasciate o tolte non sono nei nostri dati.',
    bestWins: 'Le vittorie migliori',
    bestWinsIntro: (name: string) =>
      `I fighter più forti che ${name} ha battuto, in base all'Elo che avevano quella sera.`,
    win: (how: string, day: string) => `${how}, ${day}`,
    eloThatNight: 'Elo quella sera',
  },
  fighterHeader: {
    record: (draws: boolean) =>
      `Record<sr>, prima le vittorie${draws ? ' e per ultimi i pareggi' : ''}</sr>`,
    lastFights: (count: number) => `Ultimi ${count}`,
    teams: () => 'Team',
    peak: (elo: number, day: string | null) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    landed: 'colpi significativi a segno al minuto',
    ofThrown: (percent: number) => `${il(`${percent}%`)} di quelli tentati`,
    absorbed: 'colpi significativi subiti al minuto',
    takedowns: 'takedown ogni 15 minuti',
    ofTried: (percent: number) => `${il(`${percent}%`)} di quelli tentati`,
    control: "del tempo in controllo dell'avversario",
    intro: (minutes: number) =>
      `Da ${minutes} minuti di incontri su questo sito. Un colpo significativo è qualsiasi colpo dalla distanza, più quelli pesanti da vicino e a terra.`,
    endings: 'Come sono finiti gli incontri',
    method: 'Metodo',
    won: 'Vinti',
    lost: 'Persi',
    legend: 'Lime: vinti. Contorno: persi. Solo gli incontri su questo sito.',
    agreement: (same: number, decisions: number) =>
      `Il nostro giudice IA ha indicato lo stesso vincitore dei giudici ufficiali in <b>${same} su ${decisions}</b> ${decisions === 1 ? 'decisione' : 'decisioni'}.`,
  },
  fighterMap: {
    title: 'Dove avviene quel controllo',
    more: (name) => `Gli incontri di ${name} vanno a terra più della maggior parte.`,
    less: (name) => `Gli incontri di ${name} vanno a terra meno della maggior parte.`,
    same: (name) => `Gli incontri di ${name} vanno a terra quanto quelli degli altri.`,
    controls: (name, time, average) =>
      `In un incontro di 15 minuti, ${name} controlla per ${time}. La media è ${average}.`,
    places: 'Dove si svolgono gli incontri',
    percent: (share) => `${share}%`,
    place: { distance: 'Distanza', clinch: 'Clinch', ground: 'Terra' },
    averagePlaces: (distance, clinch, ground) =>
      `Media: ${distance}% a distanza, ${clinch}% in clinch, ${ground}% a terra.`,
    byPosition: 'Tempo di controllo, per posizione',
    position: {
      halfGuard: 'Mezza guardia',
      back: 'Schiena',
      guard: 'Guardia',
      side: 'Controllo laterale',
      mount: 'Monta',
      ground: 'Altrove a terra',
      clinch: 'Clinch',
    },
    positionNote: 'Minuti ogni 15 di incontro. La tacca segna la media.',
    strikes: 'Dove arrivano i colpi significativi',
    target: { head: 'Testa', body: 'Corpo', leg: 'Gambe' },
    average: (value) => `Media: ${value}`,
    alike: (name) => `Chi combatte come ${name}?`,
    closestStar: (name) => `Tra le stelle, lo stile più vicino è quello di ${name}`,
    closest: (name) => `Lo stile più vicino è quello di ${name}`,
  },
  matchupHeader: {
    divisions: (a: string, b: string) => `${a} vs. ${b}`,
    ranked: (division: string, a: number, b: number) =>
      `${division} · n. ${a} vs. n. ${b} del nostro ranking`,
    place: (rank: number | null, division: string | null) =>
      [rank ? `N. ${rank}` : 'Fuori ranking', division && inDivision(division)]
        .filter(Boolean)
        .join(' '),
    compareOthers: 'Confronta altri due',
    favors: 'Chi vede avanti il nostro Elo',
    side: (name: string, elo: number) => `<sr>probabilità per </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count: number) =>
      count === 1 ? 'Il fighter di questo articolo' : 'I fighter di questo articolo',
    ranked: (rank: number, division: string, champion: boolean) =>
      `${champion ? 'Detiene il titolo UFC. ' : ''}N. ${rank} ${inDivision(division)} nel nostro ranking`,
    unranked: 'Record e tutti gli incontri',
  },
  reignList: {
    years: 'Anni',
    bestElo: 'Miglior Elo',
    widestLead: 'Vantaggio massimo',
    lastTitleFightLabel: 'Ultimo incontro titolato:',
    label: (division: string) => `${division}: tutti i n. 1`,
    yearCount: (years: number) => (years === 1 ? '1 anno' : `${years} anni`),
    points: (points: number) => `${points} ${points === 1 ? 'punto' : 'punti'}`,
    era: 'Era',
    span: (from: number, to: number) => (from === to ? String(from) : `${from}–${to}`),
    show: (name: string, span: string) => `Mostra ogni anno di ${name}, ${span}`,
    yearByYear: (name: string, span: string) => `${name}, ${span}, anno per anno`,
    year: 'Anno',
    elo: 'Elo',
    lead: 'Vantaggio sul nostro n. 2',
    endOf: (year: number) => `Fine ${year}`,
    noTitleFight: 'Ancora nessun incontro per il titolo',
    sameFighter: 'Stesso nome',
  },
  searchSkeleton: {
    fights: 'Caricamento degli incontri',
    fighters: 'Caricamento dei fighter',
  },
  sideBySide: {
    title: 'Dati a confronto',
    intro: (a: string, b: string) =>
      `${a} a sinistra, ${b} a destra. Il lime segna il numero migliore, dove ce n'è uno migliore.`,
    unknown: 'Non noto',
    ourElo: 'Il nostro Elo',
    ufcRanking: 'Ranking UFC',
    ufcRankingHint: 'Come riferimento. Non entra mai nel nostro Elo.',
    notRankedByUfc: 'Fuori ranking',
    record: 'Record',
    proRecord: 'Record da professionista',
    body: 'Fisico',
    bodyNote: "Qui non c'è un meglio o un peggio",
    averageNote: 'Incontri UFC, Contender Series e Road to UFC su questo sito',
    landed: 'Colpi significativi a segno al minuto',
    moreIsBetter: 'Più è meglio',
    absorbed: 'Colpi significativi subiti al minuto',
    fewerIsBetter: 'Meno è meglio',
    accuracy: 'Colpi significativi che vanno a segno',
    ofThrown: 'Di quelli tentati',
    takedowns: 'Takedown ogni 15 minuti',
    control: 'Tempo in controllo',
    ofFight: "Dell'incontro",
  },
  sourcesBox: {
    title: 'Come lo sappiamo',
  },
};
