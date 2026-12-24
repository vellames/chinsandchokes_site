import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('pt-BR');
const fights = (n: number) => `${count(n)} ${n === 1 ? 'luta' : 'lutas'}`;

/** "a", "a e b", "a, b e c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} e ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: 'Os juízes do UFC em números: quem concorda com quem',
    description:
      'Com que frequência cada juiz oficial do UFC dá um round para o mesmo lutador que os outros juízes, e que o nosso juiz de IA.',
  },
  title: 'Os juízes do UFC em números',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    'Com que frequência cada juiz oficial dá um round para o mesmo lutador que os juízes sentados ao lado, e que o nosso juiz de IA. <link>Como funciona o nosso juiz de IA</link>',
  empty: 'Os juízes aparecem aqui depois da primeira importação de lutas com papeletas.',
  field: {
    title: 'Todos os juízes juntos',
    text: (rounds: number, scored: number, judges: number) =>
      `A partir de ${count(rounds)} rounds de ${count(scored)} lutas que foram para a decisão, pontuados por ${count(judges)} juízes. Nosso juiz de IA aprendeu com a maioria destes rounds, então o número dele aqui fica um pouco acima do real: o teste justo está na página dele.`,
    /** Each one ends a sentence that starts with a percentage: "86,4% das vezes, ...". */
    facts: {
      peers: 'das vezes, dois juízes oficiais dão o round para o mesmo lutador',
      ai: 'das vezes, o nosso juiz de IA dá o round para o mesmo lutador que um juiz oficial',
      alone: 'das vezes, um juiz fica sozinho contra os outros dois',
    },
  },
  table: {
    title: 'Juiz por juiz',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough: number) =>
      `Os juízes com ${enough} lutas ou mais, começando por quem mais trabalhou. Isto não é um ranking de quem julga melhor: concordar com os outros não é o mesmo que acertar, e juízes que pegam mais lutas apertadas vão discordar mais. Um ou dois pontos de diferença são ruído.`,
    /** Column headers. */
    columns: {
      judge: 'Juiz',
      peers: 'Igual aos outros juízes',
      ai: 'Igual ao nosso juiz de IA',
      alone: 'Sozinho',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored: number, from: string, to: string) =>
      `${fights(scored)}, ${from === to ? from : `de ${from} a ${to}`}`,
    more: (judges: number, enough: number) =>
      `Outros ${count(judges)} juízes pontuaram menos de ${enough} lutas. Com tão poucas, os números oscilam por sorte, então eles ficam fora da tabela.`,
  },
  judge: {
    metaTitle: (name: string) => `${name}: juiz do UFC em números`,
    /** `peers` and `ai` are percentages already written out: "86,4%". */
    metaDescription: (name: string, scored: number, peers: string, ai: string) =>
      `${name} pontuou ${scored} ${scored === 1 ? 'luta' : 'lutas'} do UFC. Mesmo vencedor do round que outro juiz oficial em ${peers} das vezes, e que o nosso juiz de IA em ${ai}.`,
    all: 'Todos os juízes',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored: number, rounds: number, from: string, to: string) =>
      `Juiz oficial em ${count(scored)} ${scored === 1 ? 'luta' : 'lutas'} do UFC que ${scored === 1 ? 'foi' : 'foram'} para a decisão, ${count(rounds)} rounds no total, ${from === to ? `em ${from}` : `de ${from} a ${to}`}.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name: string) => `Os números de ${name}`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: 'das vezes, o mesmo vencedor do round que outro juiz oficial',
      ai: 'das vezes, o mesmo vencedor do round que o nosso juiz de IA',
      alone: 'das vezes, sozinho contra os outros dois juízes',
    },
    /** The same percentage for every judge together. */
    allJudges: (share: string) => `Todos os juízes: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'Com tão poucas lutas, estes números oscilam por sorte: um round muda vários pontos. <link>Como funciona o nosso juiz de IA</link>',
      enough:
        'Concordar com os outros não é o mesmo que acertar, e um juiz que pega mais lutas apertadas vai discordar mais. <link>Como funciona o nosso juiz de IA</link>',
    },
    split: {
      title: 'Quando as papeletas se dividem',
      none: 'Nenhuma decisão dividida ou majoritária nas papeletas que temos deste juiz.',
      text: 'Decisões divididas e majoritárias, em que as três papeletas não apontaram o mesmo vencedor.',
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (
        scored: number,
        had: { readonly winner: number; readonly loser: number; readonly draw: number },
      ) =>
        `${fights(scored)}. A papeleta tinha ${list(
          [
            had.winner > 0 && `quem venceu na frente em ${had.winner}`,
            had.loser > 0 && `quem perdeu em ${had.loser}`,
            had.draw > 0 && `empate em ${had.draw}`,
          ].filter((part) => part !== false),
        )}.`,
      /** The label of the list, for screen readers. */
      label: 'Papeletas divididas',
      recent: (shown: number) => `As ${shown} mais recentes.`,
      beat: (winner: string, loser: string) => `${winner} venceu ${loser}`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: { winner: 'Deu para quem venceu', loser: 'Deu para quem perdeu', draw: 'Deu empate' },
    },
  },
};
