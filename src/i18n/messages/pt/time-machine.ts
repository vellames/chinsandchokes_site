import type { Messages } from '..';

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'Máquina do tempo do ranking do UFC: qualquer dia desde 1993',
    description:
      'Escolha um dia e uma categoria: quem liderava o nosso Elo, só com os resultados até aquele dia, e onde está hoje.',
  },
  empty: 'A máquina do tempo começa depois da primeira importação.',
  kicker: (division) => `Máquina do tempo · ${division}`,
  title: (day) => `O ranking em ${day}`,
  lead: (first, points, second) =>
    points === 0
      ? `${first} e ${second} tinham o mesmo Elo no topo.`
      : `${first} era nº 1, ${points} ${points === 1 ? 'ponto' : 'pontos'} à frente de ${second}.`,
  alone: (first) => `Só havia ${first} na lista.`,
  future: (names, count) =>
    count === 1 ? `Logo atrás, ${names}: um futuro nº 1.` : `Logo atrás, ${names}: futuros nº 1.`,
  moved: (first, last) =>
    `Nossas lutas vão de ${first} a ${last}. Este é o dia mais próximo que temos.`,
  bar: {
    title: 'O nosso nº 1 nesta data, ano a ano',
    run: (name, from, to) => (from === to ? `${name}, ${from}` : `${name}, de ${from} a ${to}`),
  },
  days: {
    label: 'Escolha um dia',
    before: 'Mês anterior',
    after: 'Mês seguinte',
    any: 'Seu aniversário, ou qualquer dia',
    go: 'Ir',
  },
  divisions: 'Categorias',
  list: {
    title: (division) => `${division}, naquele dia`,
    columns: 'Elo naquele dia e posição hoje',
    none: 'Ninguém tinha lutado neste peso nos 18 meses antes daquele dia.',
    rank: (rank) => `Nº ${rank}`,
    moved: (places) =>
      places === 0 ? 'Mesma posição' : places > 0 ? `Subiu ${places}` : `Caiu ${-places}`,
    retired: 'Aposentadoria',
    unranked: 'Fora do ranking',
    lastFought: (month) => `Última luta: ${month}`,
  },
  note: (ranked) =>
    `A última coluna diz onde cada nome está no nosso ranking hoje. A lista conta quem tinha lutado nos 18 meses antes daquele dia, só com os resultados conhecidos até então: ${ranked} ${ranked === 1 ? 'nome' : 'nomes'} neste peso.`,
};
