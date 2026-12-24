import type { Messages } from '..';

/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge: Messages['aiJudge'] = {
  title: 'Como o nosso juiz de IA pontua um round',
  dek: 'Ele lê as estatísticas de um round e diz para quem os juízes dariam. Aprendeu isso com 29.361 notas reais.',
  metaDescription:
    'O que o nosso juiz de IA olha, como foi treinado, com que frequência concorda com os juízes oficiais do UFC e o que ele não consegue ver.',
  /** `day` is a date, already written out. */
  updated: (day: string) => `Atualizado em ${day}`,
  intro:
    'Um juiz ao lado do octógono assiste ao round e escolhe um vencedor. Nosso juiz de IA nunca vê a luta. Ele recebe os números do round, compara os dois lados e responde a uma pergunta: para quem os juízes dariam este round, e com quanta certeza?',
  looks: {
    title: 'O que ele olha',
    intro: 'De cada lutador, em cada round, ele lê:',
    items: [
      'Golpes acertados e errados, separados por cabeça, corpo e pernas, e por distância, clinch e chão',
      'Knockdowns',
      'Quedas acertadas e tentadas',
      'Tentativas de finalização e reversões',
      'Tempo de controle: quanto tempo um segurou o outro no chão ou contra a grade',
    ],
    striking:
      'A trocação é o que mais pesa. Em um teste, escondemos dele os golpes e os knockdowns, e ele passou a concordar bem menos com os juízes: quase 14 pontos a menos em 100. Esconder o tempo de controle custou menos de 2.',
    blind:
      'Ele não sabe os nomes, as cotações, a reação da torcida nem quem venceu o round anterior. Troque os dois lutadores de lugar e a resposta se inverte por inteiro.',
  },
  trained: {
    title: 'Como foi treinado',
    rounds:
      'Mostramos a ele 9.883 rounds de 3.129 lutas do UFC que foram para a decisão dos juízes, de fevereiro de 2013 a junho de 2026. Ao lado de cada round estavam as notas dos juízes oficiais, 29.361 no total. Ele aprendeu quais números costumam vencer um round, e quanto cada um pesa.',
    recent:
      'Rounds recentes contam mais, porque o jeito de julgar muda: um round perde metade do peso a cada oito anos. Por dentro, são três modelos que pontuam o round separadamente, e usamos a média deles.',
    disagreed:
      'Quando os juízes discordaram em um round, ele aprendeu isso também. É por isso que consegue dizer que um round foi apertado, em vez de só apontar um vencedor.',
  },
  agrees: {
    title: 'Com que frequência ele concorda com os juízes',
    intro:
      'Testamos com lutas que ele nunca tinha visto: 112 decisões do UFC de julho a dezembro de 2026. Veja com que frequência cada um apontou o mesmo vencedor do round que um juiz oficial.',
    /** Who picked the round winner, each next to a percentage. */
    who: {
      judge: 'Outro juiz oficial',
      ai: 'Nosso juiz de IA',
      strikes: 'Dar o round a quem acertou mais golpes significativos',
    },
    percent: (share: number) => `${share}%`,
    close:
      'Ou seja, fica perto da frequência com que dois juízes humanos concordam entre si, mas ainda abaixo. Com 112 lutas, o número real pode estar em qualquer ponto entre cerca de 80% e 86%.',
    /** `<link>` goes to the list of fights. */
    everyFight:
      'Na <link>página com todas as lutas</link>, a concordância parece maior. A maioria daquelas lutas estava no treino, então ele já tinha visto as respostas. O teste justo é o de cima.',
    /** `<link>` goes to the page of the official judges. */
    humans:
      'Os humanos também têm números. Veja com que frequência <link>cada juiz oficial</link> concorda com os outros dois, e com o nosso juiz de IA.',
  },
  percentage: {
    title: 'O que a porcentagem quer dizer',
    /** `<link>` goes to the page of that fight. */
    example:
      'Pegue o <link>round 3 de Petr Yan x Merab Dvalishvili</link> no UFC 333. Dvalishvili acertou 31 golpes significativos contra 24 de Yan, mas errou as 13 quedas que tentou. Nosso juiz de IA deu o round para Dvalishvili, com apenas 57% de certeza. Os três juízes deram para Yan, e esse round decidiu a luta.',
    near: 'Um número perto de 50% quer dizer que as estatísticas não resolvem. É aí que os juízes se dividem, e é aí que ele mais erra. Conferimos isso em 441 decisões com uma versão anterior, que pontua quase todos os rounds do mesmo jeito. Quando os três juízes concordaram em um round, ele bateu com eles 91% das vezes. Quando se dividiram em dois a um, ele ficou com os dois só 65% das vezes.',
  },
  blind: {
    title: 'O que ele não consegue ver',
    /** `<link>` goes to the text of the Unified Rules. */
    damage:
      '<strong>Dano.</strong> As <link>Regras Unificadas</link> mandam os juízes olharem primeiro o impacto dos golpes e da luta agarrada. Um jab e um soco que deixa alguém balançado valem um golpe cada nas estatísticas.',
    when: '<strong>Quando aconteceu.</strong> Ele recebe os totais do round, não a ordem. Uma blitz no fim conta o mesmo que uma no começo.',
    tenEight:
      '<strong>Rounds 10-8.</strong> São raros, e ele é ruim neles. No mesmo teste com a versão anterior, só cerca de metade dos 10-8 que ele marcou bateu com o de algum juiz.',
    deserved:
      '<strong>Quem mereceu.</strong> Ele aprendeu com juízes de verdade, então copia os erros deles também. Quando ele discorda de uma papeleta, isso não prova que os juízes erraram.',
  },
  scores: {
    title: 'Quais lutas ele pontua',
    text: 'Só rounds completos de cinco minutos e com estatísticas completas, a partir do UFC 28, em novembro de 2000. Foi o primeiro evento do UFC sob as Regras Unificadas. Se o árbitro tirou um ponto, tiramos da papeleta dele também. Nada disso é uma papeleta oficial.',
  },
  tryIt: {
    title: 'Teste no próximo round apertado',
    text: 'Antes de as notas serem lidas, pergunte o que as estatísticas deixariam passar. Quem sentiu os golpes? Quem acertou os golpes que mudaram o round? Se a sua resposta não for quem acertou mais, esse é um round em que o nosso juiz de IA pode errar.',
  },
  /** `<data>` links to the data set and `<license>` to its license: keep both names as they are. */
  credits:
    'Dados de treino: <data>nlbair/ufc-data</data>, de N. Bair, <license>CC BY 4.0</license>, montados a partir do UFCStats e do MMA Decisions.',
};
