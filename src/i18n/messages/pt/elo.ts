import type { Messages } from '..';

/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo: Messages['elo'] = {
  title: 'Como funciona o nosso Elo',
  dek: 'Um número por lutador, feito só de resultados: quem venceu quem, e como. Veja o que mexe nele, com lutas de verdade.',
  metaDescription:
    'Como avaliamos cada lutador do UFC: quanto vale uma vitória, por que uma zebra conta mais, o que o tempo parado faz e o que o número não enxerga, com lutas reais do UFC como exemplo.',
  /** `day` is a date, already written out. */
  updated: (day: string) => `Atualizado em ${day}`,
  short: {
    title: 'A versão curta',
    what: 'O Elo é um sistema de pontuação que veio do xadrez. Cada lutador tem um número. Venceu, ele sobe; perdeu, ele cai. Vencer alguém forte faz o número subir bastante. Vencer alguém que você já devia vencer quase não mexe nele.',
    start:
      'Uma carreira que começa no UFC começa com 1500. Uma que começa em qualquer outro lugar começa com cerca de 1200 e precisa subir por conta própria. Ninguém vota, e nenhum lutador ganha bônus por cinturão, por nome ou por lance bonito. O número só sabe quem enfrentou quem, quem venceu e como.',
    points: [
      'Uma zebra mexe mais no número que uma vitória que todo mundo esperava.',
      'Um nocaute ou uma finalização de quem já estava vencendo conta mais que uma decisão apertada.',
      'Vença com clareza e você fica à frente de quem venceu.',
      'As lutas antigas são relidas toda vez que entra uma nova.',
      'O tempo parado deixa o número mais fácil de mexer, até certo ponto.',
    ],
    rest: 'O resto desta página explica cada um desses pontos.',
  },
  gap: {
    title: 'O que quer dizer uma diferença de pontos',
    intro:
      'O número sozinho diz pouco. O que importa é a diferença entre dois lutadores: quanto maior ela for, mais vezes quem está na frente deve vencer.',
    /** The label of the table, for screen readers. */
    table: 'Chance de vitória pela diferença de Elo',
    /** Column headers. */
    columns: { gap: 'Diferença', chance: 'Chance de quem tem mais Elo' },
    points: (gap: number) => `${gap} pontos`,
    percent: (value: number) => `${value}%`,
    coinFlip:
      'Ou seja, 50 pontos de diferença é quase um cara ou coroa. Não dê muita importância a quem é o nº 3 e quem é o nº 4 quando os números quase se encostam.',
    chess:
      'No xadrez, 400 pontos querem dizer que o favorito vence dez partidas para cada derrota. No MMA, favoritos desse tamanho vencem bem menos: um soco acaba com a luta. Medimos isso nas lutas do UFC de 2012 a 2020, e aqui são necessários 725 pontos para chegar a dez vitórias por derrota. A conta se manteve nas lutas que vieram depois.',
    /** `<link>` goes to the page that checks our Elo against the results. */
    favors:
      'Isso diz quem o nosso Elo favorece, não quem vai vencer, e não é dica de aposta. <link>Quantas vezes o nosso Elo acerta</link> é uma conta feita às claras, ano a ano.',
  },
  surprise: {
    title: 'Uma surpresa mexe mais no número',
    text: 'Antes de cada luta, os dois números já dizem quem deveria vencer. O resultado é comparado com isso. Um favorito que vence fez o esperado e ganha pouco. Uma zebra que vence mostrou que os números estavam errados, e eles mudam bastante.',
    serra: {
      title: 'Matt Serra x Georges St-Pierre',
      result: 'Serra por nocaute, 1º round',
      text: 'Nosso Elo dava 16% de chance a Serra. Ele nocauteou o campeão no primeiro round, e uma única noite valeu 315 pontos.',
    },
    jones: {
      title: 'Jon Jones x Dominick Reyes',
      result: 'Jones por decisão unânime',
      text: 'Jones estava quase 500 pontos à frente e venceu uma decisão apertada. Foi uma defesa de cinturão, e valeu 12 pontos.',
    },
  },
  how: {
    title: 'O jeito de vencer importa',
    intro:
      'Nem toda vitória diz a mesma coisa sobre um lutador. Por isso, cada resultado tem um peso. Veja quanto conta cada tipo, de 0 a 100.',
    /** The kinds of result, each next to how much it counts. */
    weights: {
      clearFinish: 'Nocaute ou finalização de quem vencia com clareza',
      typicalFinish: 'Um nocaute ou uma finalização comum',
      evenFinish: 'Nocaute ou finalização em luta parelha',
      comebackFinish: 'Virada, quando quem venceu estava claramente atrás',
      wideDecision: 'Decisão, todos os rounds em todas as papeletas (30-27)',
      closeDecision: 'Decisão, um round de diferença em todas as papeletas (29-28)',
      splitDecision: 'Decisão dividida',
      draw: 'Empate',
    },
    decisions:
      '<strong>Decisões.</strong> Lemos as três papeletas. Quanto maior a vantagem que os juízes viram, mais a vitória conta. Em uma decisão dividida, os próprios juízes discordaram, então ela quase não mexe no número. Uma luta sem resultado não conta nada.',
    /** `<link>` goes to the page that explains our AI judge. */
    finishes:
      '<strong>Nocautes e finalizações.</strong> Um nocaute ou uma finalização conta conforme quem estava vencendo até ali. Para saber isso, um modelo treinado com papeletas reais lê as estatísticas de cada round, a mesma ideia do <link>nosso juiz de IA</link>. O golpe final fica de fora: a pergunta é quem estava na frente antes de ele entrar.',
    comeback:
      'Por que uma virada conta menos? Quem estava perdendo todos os rounds e achou um golpe mostrou menos do que quem dominou e depois definiu. E a previsão também melhora: quando testamos em lutas posteriores, contar os nocautes e as finalizações desse jeito deixou as chances do nosso Elo mais precisas.',
    same: 'Os mesmos dois lutadores, com oito meses de intervalo, mostram a diferença.',
    first: {
      title: 'Islam Makhachev x Alexander Volkanovski',
      result: 'Makhachev por decisão unânime',
      text: 'Uma decisão apertada: dois juízes marcaram 48-47. Contou 27 de 100.',
    },
    second: {
      title: 'Islam Makhachev x Alexander Volkanovski 2',
      result: 'Makhachev por nocaute, 1º round',
      text: 'Um nocaute no primeiro round contou 89 de 100. Os dois números estavam quase iguais antes das duas lutas, e esta vitória valeu quase o dobro da primeira.',
    },
    silva: {
      title: 'Anderson Silva x Chael Sonnen',
      result: 'Silva por finalização, 5º round',
      text: 'Sonnen vencia todos os rounds e acabou finalizado no quinto. Contou 2 de 100. Silva manteve o cinturão e ganhou 1 ponto.',
    },
  },
  clear: {
    title: 'Uma vitória clara mantém você na frente',
    rule: 'Um ranking que põe um lutador abaixo de alguém que ele acabou de vencer com clareza parece errado. Por isso, uma vitória clara vem com uma regra: o número de quem venceu tem de ficar acima do número de quem perdeu.',
    means:
      'Clara quer dizer uma decisão unânime, ou um nocaute ou uma finalização de quem não estava atrás.',
    ends: 'A regra acaba quando acontece uma destas coisas:',
    endings: [
      'quem venceu perde uma luta',
      'os dois lutam de novo',
      'um deles muda de categoria',
      'passam dois anos',
    ],
    others:
      'Uma decisão dividida, uma decisão majoritária e uma virada não acionam a regra. Elas continuam contando, com o peso normal.',
    yan: {
      title: 'Petr Yan x Merab Dvalishvili 3',
      result: 'Yan por decisão unânime',
      text: 'As papeletas ficaram apertadas, então a vitória contou só 16 de 100. Mas os três juízes deram a luta para Yan, e isso faz dela uma vitória clara. Yan entrou 53 pontos atrás de Dvalishvili e saiu 8 à frente.',
    },
  },
  old: {
    title: 'As lutas antigas continuam ensinando',
    again:
      'O Elo clássico atualiza depois de uma luta e nunca olha para trás. O nosso olha. Toda vez que entram resultados novos, avaliamos de novo todas as lutas, todas juntas.',
    between:
      'É por isso que um número pode se mexer entre uma luta e outra. Se quem você venceu emenda uma sequência de vitórias, a sua vitória foi melhor do que parecia, e o seu número sobe enquanto você está em casa.',
    khabib: {
      title: 'Khabib Nurmagomedov, dois anos sem lutar',
      result: 'De abril de 2014 a abril de 2016',
      text: 'Khabib venceu Rafael dos Anjos em abril de 2014 e ficou dois anos sem lutar. Nesse tempo, dos Anjos venceu cinco seguidas e conquistou o cinturão do peso-leve. Cada uma dessas vitórias fez a de Khabib parecer melhor.',
    },
    thatNight:
      'Na página de uma luta, o Elo de antes e o de depois são o número daquela noite, só com as lutas até ali. Ele nunca pega nada emprestado do futuro.',
  },
  away: {
    title: 'Tempo parado',
    text: 'As pessoas mudam. Quem volta depois de muito tempo parado pode estar melhor, pior ou só mais velho. Por isso, quanto maior o intervalo entre duas lutas, menos o número antigo segura o novo, e mais a luta da volta consegue mexer nele.',
    ceiling: 'Isso para em três anos. Quem ficou nove anos fora é tratado como quem ficou três.',
  },
  outside: {
    title: 'As lutas fora do UFC também contam',
    text: 'Poucas carreiras começam no UFC. Por isso também contamos as lutas profissionais em outras organizações, das grandes ligas aos eventos locais pequenos. A mesma vitória conta lá 41% do que conta no UFC. Testamos pesos de zero até o mesmo do UFC, e esse foi o que melhor previu as lutas do UFC.',
    arrive:
      'Quem estreia traz essa carreira junto. Se você venceu gente boa em outros lugares, chega ao UFC com um número alto. A maior diferença apareceu nas lutas com estreante: desde 2021, quem o nosso Elo apontava como favorito venceu 63% delas, contra 56% sem essas carreiras.',
    gaethje: {
      title: 'Justin Gaethje x Michael Johnson',
      result: 'Gaethje por nocaute, 2º round',
      text: 'Foi a estreia de Justin Gaethje no UFC, depois de 17 vitórias em 17 lutas em outros eventos. Isso já valia um número perto de 2000 antes do primeiro soco.',
    },
  },
  ranked: {
    title: 'Quem entra no ranking',
    intro: 'Todo lutador tem um número. Para aparecer em um ranking, é preciso:',
    needs: [
      'três lutas no UFC',
      'uma luta nos últimos 18 meses',
      'não ter se aposentado nem saído do UFC',
    ],
    division:
      'Cada lutador entra no ranking da categoria da sua última luta. O peso por peso é só a lista dos números mais altos de todas as categorias, com homens e mulheres em listas separadas.',
    active:
      'Quem está em atividade mostra o número de hoje. Os demais mostram o número depois da última luta no UFC.',
    only: 'Só quem luta no UFC aparece nos rankings, mas as lutas dessas pessoas em outras organizações contam no número. Este é o nosso ranking, não o do UFC. Mostramos o ranking do UFC ao lado do nosso só para você comparar. Ele nunca entra nos nossos números.',
  },
  blind: {
    title: 'O que ele não consegue ver',
    items: [
      '<strong>Os detalhes das lutas fora do UFC.</strong> Sabemos quem venceu e como, mas não quem estava na frente nem o que diziam as papeletas. E, quando o adversário nunca chegou ao UFC, pode faltar parte da carreira dele.',
      '<strong>Tudo o que não é resultado.</strong> Lesões, idade, um corte de peso ruim, uma luta aceita com uma semana de aviso: o número não sabe.',
      '<strong>Estilos.</strong> Ele tem um número por lutador. Não consegue dizer que um wrestler é um casamento ruim para certo striker.',
      '<strong>Uma categoria nova.</strong> O número vai junto com o lutador. Ele não sabe o que 15 libras (quase 7 kg) a mais vão fazer.',
      '<strong>Lutadores com poucas lutas.</strong> Depois de duas ou três lutas, o número é um chute aproximado. Ele fica mais firme a cada luta.',
    ],
  },
  chess: {
    title: 'Por que não é bem o Elo do xadrez',
    /** `<link>` goes to the paper of the method. */
    method:
      'Chamamos de Elo porque a ideia e a escala são as mesmas. A matemática por baixo é um método mais novo, chamado <link>Whole-History Rating</link>, criado por Rémi Coulom para o jogo de Go. É a parte que relê todas as lutas. Os pesos por tipo de vitória, a regra da vitória clara e o teto de três anos são nossos.',
    tested:
      'Escolhemos cada um deles testando em lutas que o método não tinha visto: ajustamos de 2012 a 2020 e conferimos de 2021 em diante. Uma regra só fica se não piorar as previsões.',
  },
  /** What changed in the method. `day` is the date of the change, already written out. */
  changed: {
    title: 'O que mudou',
    outside: (day: string) =>
      `<strong>${day}.</strong> A carreira fora do UFC passou a contar, com 41% do peso. Antes, todo estreante começava com 1500.`,
    ceiling: (day: string) =>
      `<strong>${day}.</strong> O tempo parado agora solta o número por três anos, no máximo. Antes, não havia teto.`,
    finishes: (day: string) =>
      `<strong>${day}.</strong> Um nocaute ou uma finalização passou a contar conforme quem estava vencendo, e uma vitória clara passou a manter quem venceu na frente.`,
  },
  /** `<link>` goes to the page each line talks about. */
  see: {
    title: 'Veja funcionando',
    rankings: '<link>Os rankings</link>, peso por peso e por categoria',
    records: '<link>Os melhores números e as maiores zebras</link>',
    compare: '<link>Compare dois lutadores</link> e veja quem o nosso Elo favorece',
    fights: 'A página de cada luta também diz o que o resultado fez com cada número, e por quê.',
  },
};
