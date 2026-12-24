import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('pt-BR');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: 'O UFC em números: como as lutas terminam, e o nosso Elo conferido',
    description:
      'Como as lutas do UFC terminam em cada categoria e em cada ano, e com que frequência quem o nosso Elo favorecia venceu de fato.',
  },
  title: 'O UFC em números',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights: number, since: string | null) =>
    `Como as lutas terminam, e com que frequência quem o nosso Elo favorecia venceu de fato.${since ? ` A partir de ${count(fights)} lutas desde ${since}.` : ''}`,
  empty: 'Os números aparecem aqui depois da primeira importação de lutas.',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part: number) => `${(100 * part).toFixed(1).replace('.', ',')}%`,
  elo: {
    title: 'O nosso Elo acerta?',
    text: 'Antes de cada luta, o nosso Elo dá uma chance de vitória a quem tem o número mais alto. Se ele diz 60%, esse lutador deveria vencer cerca de 6 lutas em 10. Foi isto que aconteceu.',
    /** `share` is a percentage already written out: "64,2%". */
    favored: (share: string, fights: number) =>
      `Quem ele favorecia venceu ${share} de ${count(fights)} lutas.`,
    /** Column headers. */
    columns: {
      chance: 'Chance que ele deu',
      fights: 'Lutas',
      said: 'Ele disse',
      won: 'Favorito venceu',
    },
    /** A range of chances, in percent. */
    band: (from: number, to: number) => (to === 100 ? `${from}% ou mais` : `${from}% a ${to}%`),
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights: number) =>
      `Só lutas com vencedor em que os dois lados já tinham mais de ${nights} noites contadas no nosso Elo: antes disso, o número diz pouco. Cada chance usa só o que tinha acontecido até aquela noite. Em uma faixa com poucas lutas, alguns pontos de diferença são sorte. Isso diz quem o nosso Elo favorece, não quem vai vencer, e não é dica de aposta. <link>Como funciona o nosso Elo</link>`,
  },
  divisions: {
    title: 'Como as lutas terminam em cada categoria',
    text: 'Entre os homens, quanto mais pesada a categoria, mais lutas terminam em nocaute. Juízes quer dizer decisão ou empate. As poucas que sobram terminaram em desclassificação.',
    /** Column header. */
    name: 'Categoria',
  },
  years: {
    title: 'Como as lutas terminam, ano a ano',
    text: 'Os primeiros anos tiveram poucas lutas e, no começo, nem tinham juízes, então os números deles oscilam bastante.',
    /** Column header. */
    name: 'Ano',
  },
};
