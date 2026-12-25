import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('pt-BR');
const list = (items: readonly string[]) => items.join(', ');
const points = (value: number) => `${value} ${value === 1 ? 'ponto' : 'pontos'}`;

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: 'Nosso Elo',
    ourAiJudge: 'Nosso juiz de IA',
    latestFights: 'Últimas lutas',
    round: (round: number) => `Round ${round}`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round: number) => `R${round}`,
    percent: (value: number) => `${value}%`,
    /** A fighter's place in our ranking of a division: "Nº 3 no peso-leve". */
    rankAt: (rank: number, division: string) => `Nº ${rank} no ${division.toLowerCase()}`,
    /** A part of a whole: "3 de 7" takedowns, "1:20 de 5:00" on the ground. */
    of: (part: number | string, whole: number | string) => `${part} de ${whole}`,
    /** The link that opens the rest of a list. */
    showOther: (count: number) => (count === 1 ? 'Mostrar mais 1' : `Mostrar os outros ${count}`),
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Finalização',
      decision: 'Decisão',
      dq: 'Desclassificação',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: 'Golpes na cabeça',
      body: 'Golpes no corpo',
      leg: 'Golpes nas pernas',
      takedowns: 'Quedas',
    },
  },
  divisionTop: {
    /** For screen readers, on the "Todos" link. */
    fullRanking: (division: string) => `Ranking completo do ${division.toLowerCase()}`,
    all: 'Todos',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (points: number) => `Nº 1 lidera por <b>${points}</b>`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: 'Lutas',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: 'Juízes',
  },
  eventList: {
    byYear: 'Eventos por ano',
  },
  fightElo: {
    title: 'O que a luta fez com o nosso Elo',
    /** `<link>` wraps the words that link to the page about the method. */
    intro:
      'Um resultado surpreendente mexe mais no número, e uma vitória clara também. <link>Como funciona</link>',
    /** The Elo before and after the fight. */
    fromTo: (before: number, after: number) => `${before} para ${after}`,
    wholeNight: 'Houve mais de uma luta naquela noite, então esta é a mudança da noite inteira.',
  },
  fightList: {
    /** The top line of a fight: "Cinturão do peso-leve. Finalização no 2º round". `how` already starts with a capital. */
    heading: (division: string, isTitle: boolean, how: string) =>
      `${isTitle ? `Cinturão do ${division.toLowerCase()}` : division}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event: string, day: string) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card: string) => `Nosso juiz de IA: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: 'Outro vencedor',
  },
  fightResults: {
    official: 'Resultado oficial',
    wins: (name: string) => `Vitória de ${name}`,
    /** How it ended, with the judges' totals when there are any: "Decisão unânime: 30–27, 29–28, 29–28". */
    ended: (how: string, totals: string | null) => (totals ? `${how}: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: 'Nosso juiz de IA quando a luta acabou',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent: number, close: boolean) =>
      `Round mais apertado: ${close ? 'só ' : ''}${percent}% de certeza`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name: string, percent: number, judgesHad: string | null) =>
      `${name}, ${percent}% de certeza${judgesHad ? `. A maioria dos juízes deu para ${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'Estatística',
    significant: 'Golpes significativos',
    knockdowns: 'Knockdowns',
    submissionAttempts: 'Tentativas de finalização',
    control: 'Tempo de controle',
    groundTime: 'Tempo no chão',
  },
  groupIndex: {
    intro: 'Com o número de lutadores neste site.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'Todos os países',
    allTeams: 'Todas as equipes',
    /** A big value: the place in our table of countries or teams. */
    place: (place: number) => `Nº ${place}`,
    /** The label under the place: "Nº 3" + "entre os países hoje, com 40 pontos". */
    countryToday: (value: number) => `entre os países hoje, com ${points(value)}`,
    teamToday: (value: number) => `entre as equipes hoje, com ${points(value)}`,
    /** The label under a percentage. */
    fightsWon: 'de vitórias nas lutas',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws: boolean) => `vitórias e derrotas${draws ? ', empates por último' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'em lutas pelo cinturão',
    /** The label under a number of fighters. */
    inTop: (top: number) => `no nosso top ${top} de alguma categoria`,
    amongBest: (men: number, women: number) =>
      `entre os ${men} melhores homens e as ${women} melhores mulheres da história`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: (count: number) => (count === 1 ? 'lutador neste site' : 'lutadores neste site'),
    recordNote:
      'O cartel conta só as lutas em que sabemos que o lutador treinava aqui. Os outros números usam a equipe mais recente que consta para cada lutador.',
    noRecordNote:
      'Não sabemos em que anos os lutadores treinaram aqui, então não há cartel. As listas usam a equipe mais recente que consta para cada lutador.',
    rankedToday: 'No ranking hoje',
    /** `name` is the country or the team. */
    nobodyRanked: (name: string) => `Ninguém de ${name} está nos nossos rankings no momento.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through: string | null) =>
      `Lutadores em atividade no UFC, pelo nosso Elo${through ? `, com as lutas até ${through}` : ''}.`,
    bestEver: 'Os melhores da história',
    everyone: 'Todos os nomes listados aqui',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team: boolean) =>
      `Pelo Elo mais alto que cada lutador atingiu logo depois de uma luta. Conta todo mundo, em atividade ou não${team ? ', mesmo quando essa noite foi antes ou depois desta academia' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count: number) => `Homens <count>(${number(count)})</count>`,
    women: (count: number) => `Mulheres <count>(${number(count)})</count>`,
    showTop: (count: number) => `Mostrar o top ${count}`,
    showAll: (count: number) => `Mostrar todos os ${count}`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event: string, day: string) => `Depois do ${event}, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name: string) => `${name}, da mais recente à mais antiga`,
    none: 'Nenhuma luta registrada.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name: string) => `Venceu ${name}`,
      loss: (name: string) => `Perdeu para ${name}`,
      draw: (name: string) => `Empatou com ${name}`,
      no_contest: (name: string) => `Sem resultado contra ${name}`,
    },
    /** A badge on a title fight. */
    title: 'Cinturão',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: 'Nosso ranking',
    ufcRanking: 'Ranking do UFC',
    lastFight: 'Última luta',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: 'Última luta, últimos 3 anos',
    notInTop: 'Fora do top 15 do UFC',
  },
  roundPanel: {
    control: 'Controle',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name: string | null, percent: number, factors: readonly string[]) =>
      `${
        name
          ? `Nosso juiz de IA deu o round para <b>${name}</b>`
          : 'Nosso juiz de IA não deu o round para <b>nenhum dos lados</b>'
      }, com ${percent}% de certeza.${factors.length > 0 ? ` O que mais pesou: ${list(factors)}.` : ''}`,
    cutShort: 'Os juízes só pontuam rounds que chegam ao fim, então este não tem nota.',
    notScored:
      'Nosso juiz de IA não pontuou este round. Ele precisa de estatísticas completas e de rounds de cinco minutos pelas regras de hoje.',
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name: string) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Tentativas de queda, minuto a minuto',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Aplicada',
    stopped: 'Defendida',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed: number, tried: number) => `Aplicou ${landed} de ${tried}`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'Nenhuma tentativa',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time: string) => `A luta acabou aos ${time}`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time: string, name: string, landed: boolean) =>
      `${time} ${name}, ${landed ? 'queda aplicada' : 'queda defendida'}`,
    /** The same for screen readers. */
    attempt: (time: string, name: string, landed: boolean) =>
      `${time}: ${name}, ${landed ? 'queda aplicada' : 'queda defendida'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: 'Empate',
    /** Column header: the name of the judge. */
    judge: 'Juiz',
    total: 'Total',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'Quanta certeza ele tem',
  },
  teamFights: {
    title: 'Como foram as lutas da equipe',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total: number, first: string, last: string, team: string) =>
      `${number(total)} ${total === 1 ? 'luta' : 'lutas'} de ${first} a ${last}, só aquelas em que sabemos que o lutador treinava na equipe ${team}.`,
    howTheyEnded: 'Como terminaram',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: 'Método',
    won: 'Vitórias',
    lost: 'Derrotas',
    runsHigh:
      'Não sabemos a equipe em todas as lutas, e sabemos mais vezes no caso dos lutadores famosos, que vencem um pouco mais. Por isso, estes números ficam um pouco acima do real. Quem treinou em duas academias conta para as duas.',
    biggestWins: 'Maiores vitórias',
    byOpponentElo: 'Pelo Elo do adversário naquela noite.',
    whoWonMost: 'Quem mais venceu aqui',
    whileHere: (team: string) =>
      `Vitórias e derrotas no período de treino na equipe ${team}, não na carreira inteira.`,
    showMore: (count: number) => `Mostrar mais ${count}`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter: string, opponent: string) => `<b>${fighter}</b> venceu ${opponent}`,
      loss: (fighter: string, opponent: string) => `<b>${fighter}</b> perdeu para ${opponent}`,
      draw: (fighter: string, opponent: string) => `<b>${fighter}</b> empatou com ${opponent}`,
      no_contest: (fighter: string, opponent: string) => `<b>${fighter}</b> x ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how: string, event: string, isTitle: boolean, day: string) =>
      `${how}. ${event}${isTitle ? ' (luta pelo cinturão)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'As equipes ao longo dos anos',
    intro:
      'As academias de que temos os anos. Um lutador pode treinar em mais de uma ao mesmo tempo.',
    /** The tooltip of a bar: the gym and its years ("Desde 2019", "2012 a 2015"). */
    stay: (gym: string, years: string) => `${gym}, ${years}`,
    alsoListed: (gyms: readonly string[]) => `Também constam, sem os anos: ${list(gyms)}.`,
  },
};
