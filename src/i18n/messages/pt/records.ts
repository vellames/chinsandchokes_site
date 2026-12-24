import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'Recordes do UFC pelo Elo: melhores números e maiores zebras',
    description:
      'O Elo mais alto que um lutador do UFC já atingiu, e as vitórias que o nosso Elo menos esperava.',
  },
  title: 'Recordes pelo Elo',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'Os melhores números que um lutador do UFC já atingiu, e as vitórias que o nosso Elo menos esperava. <link>Como funciona o nosso Elo</link>',
  empty: 'Os recordes aparecem aqui depois da primeira atualização do Elo.',
  upsets: {
    title: 'As maiores zebras',
    text: 'A chance é a que o nosso Elo dava a quem venceu logo antes da luta. Os dois lados já tinham pelo menos três noites contadas no nosso Elo.',
    beat: (winner: string, loser: string) => `${winner} venceu ${loser}`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
    percent: (value: number) => `${value}%`,
    /** Under the percentage. Must stay short. */
    chance: 'de chance',
  },
  peaks: {
    title: 'Os maiores Elos da história',
    text: 'O melhor número de cada lutador logo depois de uma luta, só com o que tinha acontecido até aquela noite.',
    after: (event: string, day: string) => `Depois do ${event}, ${day}`,
  },
  years: {
    title: 'O melhor Elo de cada ano',
    text: 'Entre todos os que lutaram naquele ano, o número mais alto depois da última luta do ano.',
  },
};
