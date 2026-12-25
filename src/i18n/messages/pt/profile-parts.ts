import type { Messages } from '..';

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: 'nosso Elo',
    highestElo: 'Maior Elo',
    ourRanking: 'Nosso ranking',
    /** A place in a ranking. */
    rank: (rank: number) => `Nº ${rank}`,
    /** A place in our ranking of a division: "Nº 3 no peso-leve". */
    rankAt: (rank: number, division: string) => `Nº ${rank} no ${division.toLowerCase()}`,
    notRanked: 'Fora do ranking',
    /** The label of a record in one promotion: "No UFC". */
    inPromotion: (promotion: string) => `No ${promotion}`,
    born: 'Nascimento',
    height: 'Altura',
    reach: 'Envergadura',
    stance: 'Base',
    /** A reach, in inches. */
    inches: (inches: number) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole: number) => `${whole}%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: 'Decisão',
      koTko: 'KO/TKO',
      submission: 'Finalização',
      disqualification: 'Desclassificação',
    },
    averageFight: 'Em uma luta média',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: 'Nosso nº 1',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: 'Última luta pelo cinturão',
    /** Between the two names of a matchup. */
    versus: 'x',
  },
  careerList: {
    /** Column headers. */
    opponent: 'Adversário',
    howAndWhere: 'Como e onde',
    points: 'Pontos',
    eloAfter: 'Elo depois',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo: number) => `Elo ${elo} naquela noite`,
    /** A badge on a title fight: keep it short. */
    title: 'Cinturão',
    /** A kind of decision as the domain names it ("decisão dividida"), as the start of a line. */
    decision: (name: string) => capitalize(name),
    /**
     * "Finalização, 2º round, 3:41", "3º round", "Decisão dividida". `method` is already in the reader's language,
     * `round` is null when the fight went the distance and `time` is the clock of the last round.
     */
    ending: (method: string | null, round: number | null, time: string | null) => {
      const when = round === null ? null : `${round}º round${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event: string | null, day: string) => (event ? `${event}, ${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card: string) => `Nosso juiz de IA: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: 'Outro vencedor',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name: string, teams: readonly string[]) =>
      `Equipe de ${name} na época: ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before: number, after: number) =>
      `<sr>, de ${before} para </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 antes da próxima". */
    beforeNext: (change: string) => `${change} antes da próxima`,
    /** Opens the reason for the points: "Por que +45". `<sr>` is only for screen readers. */
    why: (change: string, opponent: string) => `Por que ${change}<sr> contra ${opponent}</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'Round a round',
    seeFight: 'Ver a luta',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link: string, opponent: string, day: string) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'Primeiro lutador',
    second: 'Segundo lutador',
    submit: 'Comparar',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: 'Fileira de cima: nosso nº 1. Fileira de baixo: a última luta pelo cinturão.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: { win: 'Vitória', loss: 'Derrota', draw: 'Empate', noContest: 'Sem resultado' },
    /**
     * A shaded stretch of the chart: "Cinturão do peso-leve, de 1 de jun. de 2024 a 28 de jun. de 2025", or
     * "..., desde 9 de mai. de 2026" while nobody else has won a title fight there. Never "campeão de X a Y".
     */
    titleStretch: (division: string, from: string, to: string | null) =>
      `Cinturão do ${division.toLowerCase()}, ${to ? `de ${from} a ${to}` : `desde ${from}`}`,
    chartIntro: 'Nosso Elo logo depois de cada luta. Escolha um ponto para ver a noite.',
    mostWon: 'Mais pontos ganhos',
    mostLost: 'Mais pontos perdidos',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent: string, day: string) => `x ${opponent}, ${day}`,
    shaded:
      'Sombreado: de uma vitória em luta pelo cinturão até outra pessoa vencer uma na mesma categoria. Cinturões deixados vagos ou retirados não estão nos nossos dados.',
    bestWins: 'Melhores vitórias',
    bestWinsIntro: (name: string) =>
      `Os adversários mais fortes que ${name} venceu, pelo Elo que tinham naquela noite.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how: string, day: string) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: 'Elo naquela noite',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws: boolean) =>
      `Cartel<sr>, vitórias primeiro${draws ? ' e empates por último' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count: number) => `Últimas ${count}`,
    teams: (count: number) => (count > 1 ? 'Equipes' : 'Equipe'),
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo: number, day: string | null) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: 'golpes significativos acertados por minuto',
    ofThrown: (percent: number) => `${percent}% dos que tentou`,
    absorbed: 'golpes significativos recebidos por minuto',
    takedowns: 'quedas a cada 15 minutos',
    ofTried: (percent: number) => `${percent}% das que tentou`,
    /** Under a percentage: "45% do tempo no controle do adversário". */
    control: 'do tempo no controle do adversário',
    intro: (minutes: number) =>
      `A partir de ${minutes} minutos de luta neste site. Golpe significativo é todo golpe à distância, mais os golpes fortes no corpo a corpo e no chão.`,
    endings: 'Como as lutas terminaram',
    /** Column headers. */
    method: 'Método',
    won: 'Vitórias',
    lost: 'Derrotas',
    legend: 'Verde-limão: vitórias. Contorno: derrotas. Só as lutas neste site.',
    agreement: (same: number, decisions: number) =>
      `Nosso juiz de IA apontou o mesmo vencedor que os juízes oficiais em <b>${same} de ${decisions}</b> ${decisions === 1 ? 'decisão' : 'decisões'}.`,
  },
  fighterMap: {
    title: 'Onde esse controle acontece',
    more: (name) => `As lutas de ${name} vão para o chão mais que a maioria.`,
    less: (name) => `As lutas de ${name} vão para o chão menos que a maioria.`,
    same: (name) => `As lutas de ${name} vão para o chão tanto quanto as dos outros.`,
    controls: (name, time, average) =>
      `Em uma luta de 15 minutos, ${name} controla ${time}. A média é ${average}.`,
    places: 'Onde as lutas acontecem',
    percent: (share) => `${share}%`,
    place: { distance: 'Distância', clinch: 'Clinch', ground: 'Chão' },
    averagePlaces: (distance, clinch, ground) =>
      `Média: ${distance}% à distância, ${clinch}% no clinch, ${ground}% no chão.`,
    byPosition: 'Tempo de controle, por posição',
    position: {
      halfGuard: 'Meia-guarda',
      back: 'Costas',
      guard: 'Guarda',
      side: 'Cem quilos',
      mount: 'Montada',
      ground: 'Outras no chão',
      clinch: 'Clinch',
    },
    positionNote: 'Minutos a cada 15 de luta. O traço marca a média.',
    strikes: 'Onde os golpes significativos acertam',
    target: { head: 'Cabeça', body: 'Corpo', leg: 'Pernas' },
    average: (value) => `Média: ${value}`,
    alike: (name) => `Quem luta como ${name}?`,
    closestStar: (name) => `Entre as estrelas, ${name} chega mais perto`,
    closest: (name) => `${name} chega mais perto`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a: string, b: string) => `${a} x ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division: string, a: number, b: number) =>
      `${division} · Nº ${a} x nº ${b} no nosso ranking`,
    /** Under a name: "Nº 3 no peso-leve", "Fora do ranking no peso-leve", "Fora do ranking". */
    place: (rank: number | null, division: string | null) =>
      [rank ? `Nº ${rank}` : 'Fora do ranking', division && `no ${division.toLowerCase()}`]
        .filter(Boolean)
        .join(' '),
    compareOthers: 'Comparar outros dois',
    favors: 'Quem o nosso Elo favorece',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name: string, elo: number) => `<sr>de chance para </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count: number) =>
      count === 1 ? 'Quem aparece nesta matéria' : 'Lutadores nesta matéria',
    ranked: (rank: number, division: string, champion: boolean) =>
      `${champion ? 'Cinturão do UFC. ' : ''}Nº ${rank} no ${division.toLowerCase()} no nosso ranking`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: 'Cartel e todas as lutas',
  },
  reignList: {
    /** Column headers. */
    years: 'Anos',
    bestElo: 'Melhor Elo',
    widestLead: 'Maior vantagem',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: 'Última luta pelo cinturão:',
    /** What a screen reader calls the list. */
    label: (division: string) => `${division}: todos os nº 1`,
    yearCount: (years: number) => (years === 1 ? '1 ano' : `${years} anos`),
    points: (points: number) => `${points} ${points === 1 ? 'ponto' : 'pontos'}`,
    /** A badge on three years or more as our No. 1; short. */
    era: 'Era',
    /** The years of a spell as our No. 1, in words. */
    span: (from: number, to: number) => (from === to ? String(from) : `${from} a ${to}`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name: string, span: string) => `Mostrar cada ano de ${name}, ${span}`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name: string, span: string) => `${name}, ${span}, ano a ano`,
    year: 'Ano',
    elo: 'Elo',
    lead: 'Vantagem sobre o nosso nº 2',
    endOf: (year: number) => `Fim de ${year}`,
    noTitleFight: 'Ainda sem luta pelo cinturão',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: 'O próprio nº 1',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: 'Carregando lutas',
    fighters: 'Carregando lutadores',
  },
  sideBySide: {
    title: 'Os números lado a lado',
    intro: (a: string, b: string) =>
      `${a} à esquerda, ${b} à direita. O verde-limão marca o número melhor, quando há um melhor.`,
    /** A fact we don't have. */
    unknown: 'Não sabemos',
    /** The name of a group of rows, and of its first row. */
    ourElo: 'Nosso Elo',
    ufcRanking: 'Ranking do UFC',
    ufcRankingHint: 'Só como referência. Ele nunca entra no nosso Elo.',
    /** The value of the "Ranking do UFC" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'Fora do ranking',
    record: 'Cartel',
    proRecord: 'Cartel profissional',
    body: 'Físico',
    bodyNote: 'Aqui não há melhor nem pior',
    averageNote: 'Lutas do UFC, do Contender Series e do Road to UFC neste site',
    landed: 'Golpes significativos acertados por minuto',
    moreIsBetter: 'Quanto mais, melhor',
    absorbed: 'Golpes significativos recebidos por minuto',
    fewerIsBetter: 'Quanto menos, melhor',
    accuracy: 'Golpes significativos que acertam',
    ofThrown: 'Dos que tentou',
    takedowns: 'Quedas a cada 15 minutos',
    control: 'Tempo no controle',
    ofFight: 'Da luta',
  },
  sourcesBox: {
    title: 'Como sabemos',
  },
};
