import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: 'Lutador do dia: adivinhe quem é do UFC',
    description:
      'Um nome novo para adivinhar todo dia, em seis palpites. Cada um diz o que está certo e para que lado ir.',
  },
  empty: 'O primeiro lutador do dia chega depois da primeira importação.',
  kicker: (day) => `Lutador do dia · ${day}`,
  traits: {
    division: 'Categoria',
    country: 'País',
    stance: 'Base',
    born: 'Nasceu',
    debut: (promotion) => `Estreia no ${promotion}`,
    best: 'Melhor Elo',
  },
  facts: (wins, fights, promotion, best) =>
    `${wins} ${wins === 1 ? 'vitória' : 'vitórias'} em ${fights} ${fights === 1 ? 'luta' : 'lutas'} no ${promotion}.${best === null ? '' : ` Melhor Elo: ${best}.`}`,
  teaser: {
    title: 'Quem é o lutador?',
    text: 'Um nome por dia, seis palpites. O desenho fica mais nítido a cada um.',
    action: 'Jogar hoje',
  },
};
