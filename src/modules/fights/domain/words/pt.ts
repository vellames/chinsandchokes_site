import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in Brazilian Portuguese. Same shape as `en.ts`; read its header first.
 *
 * A function that gets a name cannot know if it is a man or a woman, so no sentence here depends on it:
 * "entrou como zebra" instead of "era o azarão", "Cinturão" instead of "Campeão/Campeã".
 * A division arrives with a capital ("Peso-leve") and goes in lower case inside a sentence.
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const points = (n: number) => count(n, 'ponto');
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const lower = (text: string) => text.toLowerCase();

/** "2º round". */
const nth = (round: number) => `${round}º round`;

/** "1", "1 e 2", "1, 2 e 3". */
const list = (items: readonly string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} e ${items.at(-1)}`;

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'decisão unânime',
  decision_split: 'decisão dividida',
  decision_majority: 'decisão majoritária',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'finalização',
  dq: 'desclassificação',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]} no ${nth(round)}`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  rounds.length === 1
    ? `Os juízes discordaram no round ${rounds[0]}.`
    : `Os juízes discordaram nos rounds ${list(rounds.map(String))}.`;

/** Rank 0 is the UFC's champion: "cinturão" works for a man and for a woman. */
const place = (rank: number) => (rank === 0 ? 'cinturão' : `nº ${rank}`);

const COUNT: Readonly<Record<number, string>> = {
  1: 'Um',
  2: 'Dois',
  3: 'Três',
  4: 'Quatro',
  5: 'Cinco',
  6: 'Seis',
};

export const pt: Words = {
  text: {
    list,
    sentences: (parts: readonly string[]) => parts.join(' '),
  },

  /** They agree with "base" (the label of the row): "base destra", "base canhota". */
  stance: {
    Orthodox: 'Destra',
    Southpaw: 'Canhota',
    Switch: 'Troca de base',
    'Open Stance': 'Base aberta',
    Sideways: 'Base lateral',
  },

  division: {
    Flyweight: 'Peso-mosca',
    Bantamweight: 'Peso-galo',
    Featherweight: 'Peso-pena',
    Lightweight: 'Peso-leve',
    Welterweight: 'Peso-meio-médio',
    Middleweight: 'Peso-médio',
    'Light Heavyweight': 'Peso-meio-pesado',
    Heavyweight: 'Peso-pesado',
    "Women's Strawweight": 'Peso-palha feminino',
    "Women's Flyweight": 'Peso-mosca feminino',
    "Women's Bantamweight": 'Peso-galo feminino',
    "Women's Featherweight": 'Peso-pena feminino',
    "Men's pound for pound": 'Peso por peso masculino',
    "Women's pound for pound": 'Peso por peso feminino',
    Catchweight: 'Peso-casado',
    'Catch Weight': 'Peso-casado',
    'Open Weight': 'Peso aberto',
    'Super Heavyweight': 'Peso-superpesado',
  },

  story: {
    decision: (method: Decision) => DECISIONS[method],
    ending,
    endingAlone: (method: WinMethod, round: number) => capital(ending(method, round)),
    result: (winner: string, method: WinMethod, round: number) =>
      `${winner}, ${ending(method, round)}`,
    draw: 'Empate',
    noContest: 'Sem resultado',
    aiAhead: (name: string, score: number, otherScore: number) => `${name} ${score}–${otherScore}`,
    aiEven: (a: number, b: number) => `Empate, ${a}–${b}`,
    versus: (a: string, b: string) => `${a} x ${b}`,

    headline: {
      noContest: (a: string, b: string) => `${a} x ${b} terminou sem vencedor`,
      draw: (a: string, b: string) => `${a} x ${b} terminou em empate`,
      dq: (winner: string, loser: string) => `${winner} venceu ${loser} por desclassificação`,
      koTko: (winner: string, loser: string, round: number) =>
        `${winner} nocauteou ${loser} no ${nth(round)}`,
      submission: (winner: string, loser: string, round: number) =>
        `${winner} finalizou ${loser} no ${nth(round)}`,
      oneRound: (a: string, b: string) => `${a} x ${b} foi decidida em um round`,
      split: (a: string, b: string) => `${a} x ${b} dividiu os juízes`,
      majority: (winner: string, loser: string) =>
        `${winner} superou ${loser} em duas das três papeletas`,
      unanimous: (winner: string, loser: string) => `${winner} venceu ${loser} nas três papeletas`,
    },

    dek: {
      noContest: (round: number) =>
        `A luta foi interrompida no ${nth(round)} e, oficialmente, não conta para nenhum dos lados.`,
      finish: (o: { detail: string | null; time: string; round: number; card: CardAtFinish }) => {
        const when = `${o.detail ? `${o.detail}, aos` : 'Aos'} ${o.time} do ${nth(o.round)}.`;
        if (o.card.kind === 'none') return when;
        if (o.card.kind === 'even')
          return `${when} Até ali, nosso juiz de IA tinha a luta empatada.`;
        return `${when} Nosso juiz de IA tinha ${o.card.name} na frente ${o.card.untilThen ? 'até ali, ' : ''}depois de ${count(o.card.rounds, 'round')}.`;
      },
      noScores:
        'Não há registro das notas round a round desta luta, então mostramos o resultado e as estatísticas.',
      unconfirmed:
        'Não conseguimos confirmar as notas dos juízes round a round, então mostramos só o resultado.',
      oneRound: (round: number, title: boolean) =>
        `Os juízes concordaram em todos os rounds, menos um. O round ${round} dividiu os três e ${title ? 'decidiu o cinturão' : 'decidiu a luta'}.`,
      agreed: 'Os três juízes concordaram sobre quem venceu cada round.',
      disagreed: judgesDisagreed,
    },

    noAi: {
      endedEarly: 'Acabou antes de um round completo',
      notScored: 'Sem nota do nosso juiz de IA',
    },

    roundTitle: {
      finish: (round: number) => `Round ${round}: o fim da luta`,
      won: (round: number, name: string) => `Round ${round}: ${name}`,
      split: (round: number) => `Round ${round}: os juízes se dividiram`,
      plain: (round: number) => `Round ${round}`,
      onOurCard: (round: number, name: string) => `Round ${round}: ${name} na nossa papeleta`,
      even: (round: number) => `Round ${round}: empate`,
    },

    round: {
      noStrikes: 'Ninguém acertou um golpe significativo.',
      sameStrikes: (landed: number) =>
        `Cada lado acertou ${count(landed, 'golpe significativo', 'golpes significativos')}.`,
      moreStrikes: (name: string, landed: number, otherLanded: number) =>
        `${name} acertou ${count(landed, 'golpe significativo', 'golpes significativos')}, contra ${otherLanded}.`,
      actions: (name: string, did: RoundActions) => {
        const parts = [
          did.knockdowns > 0 && `conseguiu ${count(did.knockdowns, 'knockdown')}`,
          did.takedowns &&
            `acertou ${did.takedowns.landed} de ${count(did.takedowns.attempted, 'tentativa de queda', 'tentativas de queda')}`,
          did.control && `teve o controle por ${did.control}`,
          did.submissions > 0 && `tentou ${count(did.submissions, 'finalização', 'finalizações')}`,
        ].filter((part) => typeof part === 'string');
        return `${name} ${list(parts)}.`;
      },
      deduction: (taken: number, name: string) => `O árbitro tirou ${points(taken)} de ${name}.`,
      allJudges: (judges: number, name: string) =>
        judges === 1
          ? `O juiz deu o round para ${name}.`
          : `Os ${judges === 3 ? 'três' : judges} juízes deram o round para ${name}.`,
      votes: (sides: readonly { name: string; votes: number }[], even: number) =>
        `Juízes: ${[...sides.map((s) => `${s.votes} para ${s.name}`), ...(even > 0 ? [count(even, 'empate')] : [])].join(', ')}.`,
    },

    factors: {
      'head strikes': 'golpes na cabeça',
      'body strikes': 'golpes no corpo',
      'leg strikes': 'golpes nas pernas',
      knockdowns: 'knockdowns',
      takedowns: 'quedas',
      'control time': 'tempo de controle',
      'submissions and reversals': 'finalizações e reversões',
      'non-significant strikes': 'golpes não significativos',
    },

    lessons: {
      'head strikes':
        'Golpe limpo na cabeça é o que um juiz enxerga com mais facilidade. Conte esses antes de contar o total de socos.',
      'body strikes':
        'Golpes no corpo fazem menos barulho na torcida, mas também pontuam como trocação efetiva.',
      'leg strikes':
        'Chutes nas pernas pontuam mais quando mudam o jeito de o outro se mexer. Olhe a base, não só o chute.',
      knockdowns:
        'Um knockdown é o sinal mais claro de dano em um round. Os juízes pesam o dano antes do volume.',
      takedowns:
        'Uma queda pontua pelo que vem depois. Quando ela entrar, pergunte o que quem ficou por cima fez com a posição.',
      'control time':
        'Segurar alguém no chão vale mais quando leva a golpes ou a ameaças de finalização. É isso que os juízes olham primeiro.',
      'submissions and reversals':
        'Uma tentativa de finalização conta quando põe o outro em perigo de verdade, mesmo que ele escape.',
      'non-significant strikes':
        'Golpes pequenos no clinch e no chão vão somando quando nada maior acontece no round.',
    },

    cards: {
      noAi: 'Nosso juiz de IA não pontuou esta luta. Ele precisa de estatísticas completas e de rounds de cinco minutos pelas regras de hoje.',
      unconfirmed:
        'Não conseguimos confirmar as notas oficiais round a round, então só a nossa papeleta está aqui.',
      notPublic: 'Não há papeleta oficial pública desta luta, então só a nossa está aqui.',
      disagreed: judgesDisagreed,
      agreed: 'Os juízes concordaram sobre quem venceu cada round.',
      deduction: (o: { points: number; name: string; round: number; included: boolean }) =>
        `O árbitro tirou ${o.points === 1 ? 'um ponto' : `${o.points} pontos`} de ${o.name} no ${nth(o.round)}${o.included ? ', e todas as papeletas aqui já contam com isso' : ''}.`,
    },
  },

  eloReason: {
    draw: {
      favorite: (me: string) =>
        `Nosso Elo esperava vitória de ${me}, então o empate custa um pouco.`,
      underdog: (me: string) =>
        `Nosso Elo esperava derrota de ${me}, então o empate ajuda um pouco.`,
      even: 'Nosso Elo via uma luta parelha, então o empate muda pouco.',
    },
    clearFavorite: {
      won: (me: string) => `Nosso Elo esperava vitória de ${me}, então a vitória valeu menos.`,
      lost: (me: string) => `Nosso Elo esperava vitória de ${me}, então a derrota custou mais.`,
    },
    favorite: {
      won: (me: string) =>
        `${me} tinha o favoritismo pelo nosso Elo, então a vitória valeu um pouco menos.`,
      lost: (me: string) =>
        `${me} tinha o favoritismo pelo nosso Elo, então a derrota custou um pouco mais.`,
    },
    even: 'Nosso Elo via uma luta parelha.',
    underdog: {
      won: (me: string) => `${me} entrou como zebra pelo nosso Elo, então a vitória valeu mais.`,
      lost: (me: string) =>
        `${me} entrou como zebra pelo nosso Elo, então a derrota custou um pouco menos.`,
    },
    clearUnderdog: {
      won: (me: string) => `Nosso Elo esperava derrota de ${me}, então a vitória valeu muito mais.`,
      lost: (me: string) => `Nosso Elo esperava derrota de ${me}, então a derrota custou menos.`,
    },

    counted: {
      draw: 'Um empate quase não conta.',
      finish: 'Uma vitória por via rápida conta mais que uma decisão apertada.',
      comeback: (winner: string) =>
        `Sem a sequência final, ${winner} estava atrás nas estatísticas, então contou como virada, que vale menos.`,
      clearFinish: (winner: string) =>
        `${winner} estava na frente nas estatísticas e encerrou a luta antes do fim, o tipo de vitória que mais conta.`,
      closeFinish: (winner: string) =>
        `${winner} encerrou antes do fim uma luta parelha nas estatísticas, então contou menos que uma vitória de um lado só.`,
      oneSidedDecision:
        'Foi uma decisão de um lado só, que conta quase tanto quanto uma vitória por via rápida.',
      decision: 'Uma decisão conta menos que uma vitória por via rápida de um lado só.',
      splitDecision: 'Os juízes se dividiram, e uma decisão dividida conta pouco.',
      closeDecision: 'As papeletas ficaram apertadas, e uma decisão apertada conta menos.',
    },

    passed: (o: { decision: boolean; me: string; them: string; won: boolean }) =>
      `${o.decision ? 'Os juízes foram unânimes, então' : 'A vitória foi clara, então'} ${o.me} também ${o.won ? 'passou à frente de' : 'ficou atrás de'} ${o.them}.`,
    newToRanking: (me: string) =>
      `${me} tinha poucas lutas no nosso ranking, e as primeiras lutas mexem mais no número.`,
    otherResults:
      'O número também reage a outros resultados daquela noite, e desta vez eles pesaram mais que a própria luta.',
  },

  headlines: {
    passed: (winner: string, loser: string) => `${winner} acaba de passar ${loser}`,
    gained: (name: string, gain: number) => `${name} ganhou ${points(gain)}`,
    atBest: 'No melhor número da carreira',
    belowBest: (below: number) => `${points(below)} abaixo do melhor da carreira`,
    disagreement: (o: { votes: number; cards: number; winner: string; ours: string }) => {
      const judges =
        o.votes === 0
          ? 'Os juízes viram'
          : o.votes === o.cards && o.cards === 3
            ? 'Os três juízes viram'
            : o.votes === 1
              ? 'Um juiz viu'
              : `${(o.votes <= 3 && COUNT[o.votes]) || o.votes} juízes viram`;
      return `${judges} vitória de ${o.winner}. Nosso juiz de IA viu vitória de ${o.ours}.`;
    },
    differentRounds: (rounds: readonly number[]) =>
      `Ele viu os rounds ${list(rounds.map(String))} de um jeito diferente da maioria dos juízes.`,
    differentRound: (o: {
      round: number;
      story: string;
      name: string;
      sure: number;
      barely: boolean;
    }) =>
      `O round ${o.round} fez a diferença. ${o.story} Nosso juiz de IA deu o round para ${o.name}, com ${o.barely ? 'apenas ' : ''}${o.sure}% de certeza.`,
    career: {
      atPeak: (active: boolean) =>
        active ? 'No ponto mais alto da carreira' : 'Saiu no ponto mais alto da carreira',
      belowPeak: (below: number, day: string) => `${points(below)} abaixo do auge, de ${day}`,
      peak: (peak: number, day: string) => `O auge: ${peak}, em ${day}`,
    },
  },

  era: {
    reign: (o: { years: number; from: number; to: number }) =>
      o.years === 1 ? `1 ano, ${o.from}` : `${o.years} anos seguidos, de ${o.from} a ${o.to}`,
    title: {
      none: 'A categoria ainda não teve luta pelo cinturão.',
      otherOnce: (name: string) => `${name} tinha vencido.`,
      others: (o: {
        differed: number;
        years: number;
        who: readonly { name: string; years: readonly number[] }[];
      }) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when =
          o.differed === o.years ? 'em todos os anos' : `em ${o.differed} de ${o.years} anos`;
        return `Outra pessoa tinha vencido ${when}: ${who}.`;
      },
      sameFrom: (year: number) =>
        `O próprio nº 1 tinha vencido, a partir de ${year}. Antes disso, não houve luta pelo cinturão.`,
      same: (years: number) =>
        years === 1
          ? 'O próprio nº 1 tinha vencido.'
          : 'O próprio nº 1 tinha vencido, em todos os anos.',
    },
    summary: (o: { eras: number; latest: { name: string; lead: number | null } | null }) => {
      const held =
        o.eras === 0
          ? 'Ninguém foi nosso nº 1 por três anos seguidos ainda.'
          : o.eras === 1
            ? 'Só um nome foi nosso nº 1 por três anos seguidos ou mais.'
            : `${COUNT[o.eras] ?? o.eras} nomes foram nosso nº 1 por três anos seguidos ou mais.`;
      if (!o.latest) return held;
      const ahead =
        o.latest.lead === null ? '' : `, ${points(o.latest.lead)} à frente do nosso nº 2`;
      return `${held} O nº 1 mais recente é ${o.latest.name}${ahead}.`;
    },
  },

  career: {
    recordWithNoContests: (record: string, noContests: number) =>
      `${record} (${noContests} sem resultado)`,
    views: {
      all: 'Todas',
      title: 'Pelo cinturão',
      finishes: 'Via rápida',
      losses: 'Derrotas',
    },
    eloNote: {
      retired: (day: string) => `Elo final antes da aposentadoria, depois da luta de ${day}`,
      inactive: (day: string) => `Nosso Elo depois da última luta que contou, em ${day}`,
      active: (o: { through: string; afterLast: number | null; unranked: boolean }) =>
        [
          `Nosso Elo, com as lutas até ${o.through}.`,
          o.afterLast !== null && `Era ${o.afterLast} logo depois da última luta.`,
          o.unranked && 'Ainda fora do ranking: são necessárias três lutas no UFC.',
        ]
          .filter(Boolean)
          .join(' '),
    },
  },

  matchup: {
    caveats: {
      menAndWomen:
        'Homens e mulheres nunca se enfrentam no UFC, então nosso Elo não tem como comparar.',
      unrated:
        'Nosso Elo precisa de uma luta que conte de cada lado, então não há chance para mostrar.',
      weights: 'São pesos diferentes, e nosso Elo não sabe nada de tamanho.',
      inactive: (name: string) =>
        `${name} não está em atividade no UFC, então aqui vale o Elo depois da última luta que contou.`,
      newcomer: (name: string) =>
        `${name} tem poucas lutas no nosso ranking, então o número ainda pode mudar bastante.`,
    },
    headline: {
      sideBySide: (a: string, b: string) => `${a} e ${b}, lado a lado`,
      tooClose: 'Nosso Elo não vê diferença',
      clearFavorite: (name: string) => `${name} tem favoritismo claro no nosso Elo`,
      edge: (name: string) => `${name} leva vantagem no nosso Elo`,
    },
    sameElo: 'O Elo é o mesmo, então a chance fica igual para cada lado.',
    chance: (o: { ahead: string; apart: number; share: number; coinFlip: boolean }) =>
      [
        `${o.ahead} tem ${o.apart} ${o.apart === 1 ? 'ponto' : 'pontos'} de Elo a mais.`,
        `Em 100 lutas entre lutadores com essa distância, nosso Elo espera que quem está na frente vença cerca de ${o.share}.`,
        ...(o.coinFlip ? ['É quase um cara ou coroa.'] : []),
      ].join(' '),
  },

  rating: {
    official: {
      notRanked: 'Sem posição',
      notRankedLabel: 'no top 15 do próprio UFC',
      champion: 'Cinturão',
      place: (rank: number) => `Nº ${rank}`,
      label: (o: {
        division: string | null;
        others: readonly { rank: number; division: string }[];
      }) =>
        [
          `${o.division ? `no ${lower(o.division)}, ` : ''}no ranking do próprio UFC`,
          ...o.others.map((other) => `${place(other.rank)} no ${lower(other.division)}`),
        ].join(', '),
    },
    officialPlace: (o: { rank: number; division: string | null }) =>
      `${o.rank === 0 ? 'Cinturão' : `Nº ${o.rank}`}${o.division ? ` no ${lower(o.division)}` : ''}`,
    officialLine: (o: { rank: number; division: string | null }) =>
      `${o.rank === 0 ? 'Cinturão do UFC' : `Nº ${o.rank} do UFC`}${o.division ? ` no ${lower(o.division)}` : ''}`,
  },

  gym: {
    moved: (name, move) => `${name} (${move === 'joined' ? 'entrou' : 'saiu'} naquele ano)`,
    years: {
      span: (from: number, to: number) => `${from} a ${to}`,
      since: (year: number) => `Desde ${year}`,
      joined: (year: number) => `Entrou em ${year}`,
      until: (year: number) => `Até ${year}`,
      seen: (year: number) => `Por lá em ${year}`,
    },
  },

  gap: {
    topics: {
      volume: 'Volume',
      defense: 'Defesa',
      accuracy: 'Precisão',
      takedowns: 'Quedas',
      control: 'Controle',
      age: 'Idade',
      reach: 'Envergadura',
    },
    rate: (value: number) => value.toFixed(1).replace('.', ','),
    share: (value: number) => `${Math.round(100 * value)}%`,
    versus: (a: string, b: string) => `${a} x ${b}`,
    years: (years: number) => `${years} anos`,
    inches: (inches: number) => `${inches} polegadas`,
    volume: (one: string, n: string, two: string, m: string) =>
      `${one} acerta ${n} golpes significativos por minuto; ${two}, ${m}.`,
    defense: (one: string, n: string, two: string, m: string) =>
      `${one} recebe ${n} golpes significativos por minuto; ${two}, ${m}.`,
    accuracy: (one: string, n: string, two: string, m: string) =>
      `${one} acerta ${n} dos golpes significativos que tenta; ${two}, ${m}.`,
    takedowns: (one: string, n: string, two: string, m: string) =>
      `${one} acerta ${n} quedas a cada 15 minutos; ${two}, ${m}.`,
    control: (one: string, n: string, two: string, m: string) =>
      `${one} passa ${n} da luta no controle; ${two}, ${m}.`,
    born: (a: string, yearA: string, b: string, yearB: string) =>
      `${a} nasceu em ${yearA}; ${b}, em ${yearB}.`,
    reach: (longer: string, inches: number, shorter: string, otherInches: number) =>
      `${longer} tem ${inches}″ de envergadura; ${shorter}, ${otherInches}″.`,
  },
};
