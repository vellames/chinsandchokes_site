import type { Messages } from '..';

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Cada lutador no nosso top ${top} de uma categoria rende pontos: ${first} para o nº 1, ${second} para o nº 2, até chegar a 1 para o nº ${top}.`;

const through = (day: string | null) => (day ? ` Com as lutas até ${day}.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `, com ${names.join(', ')}${more ? ' e outros nomes' : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: 'Todos os rankings',
  empty: {
    title: 'A tabela está a caminho',
    text: 'Ela aparece aqui depois da primeira atualização do Elo.',
  },
  today: 'Hoje',
  /** After the number of a row. Must stay short. */
  points: 'pontos',
  /** A few names in a row. */
  names: (names: readonly string[]) => names.join(', '),
  countries: {
    meta: {
      title: 'Rankings do UFC por país: hoje e na história',
      description:
        'Qual país tem os melhores lutadores do UFC? Todos os países ordenados pelo nosso Elo, hoje e na história do UFC.',
    },
    title: 'Rankings por país',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `Qual país tem os melhores lutadores do UFC, hoje e na história. Abra um país para ver os lutadores.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count: number, top: number, name: string, rank: number, division: string) =>
      `${count} no top ${top}. Melhor: ${name}, nº ${rank} no ${division.toLowerCase()}`,
    ever: {
      title: 'Na história',
      text: (men: number, women: number) =>
        `Quantos dos ${men} melhores homens e das ${women} melhores mulheres da história do UFC cada país tem, pelo Elo mais alto que atingiram.`,
      /** After the number of a row. Must stay short. */
      unit: 'entre os melhores',
    },
    note: 'Inglaterra, Escócia, País de Gales e Irlanda do Norte contam como Reino Unido, porque nossos dados nem sempre separam os quatro. O país é aquele que consta hoje para cada lutador.',
    all: 'Todos os países',
  },
  country: {
    metaTitle: (country: string) => `${country}: os melhores lutadores do UFC, hoje e na história`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country: string, names: readonly string[], more: boolean) =>
      `Os lutadores do UFC deste país (${country}) pelo nosso Elo, hoje e na história${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'Equipes de MMA ordenadas pelos seus lutadores do UFC',
      description:
        'Qual academia tem os melhores lutadores do UFC no momento? Todas as equipes ordenadas pelo nosso Elo, com uma página para cada uma.',
    },
    title: 'Rankings por equipe',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `Qual academia tem os melhores lutadores do UFC no momento. Abra uma equipe para ver quem treina lá.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top: number, first: number, second: number, least: number) =>
      `${earns(top, first, second)} Uma equipe precisa de pelo menos ${least} deles para aparecer aqui.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count: number, top: number, names: readonly string[], more: number) =>
      `${count} no top ${top}: ${names.join(', ')}${more > 0 ? ` e mais ${more}` : ''}`,
    noAllTime:
      'Não há tabela histórica: em muitas lutas antigas não sabemos onde o lutador treinava, então não seria justo. Abra uma equipe para ver o cartel dela nas lutas que conhecemos.',
    all: 'Todas as equipes com três lutadores ou mais',
  },
  team: {
    metaTitle: (team: string) => `${team}: cartel no UFC, lutadores e lutas`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team: string, names: readonly string[], more: boolean) =>
      `O desempenho da equipe ${team} no UFC: vitórias, derrotas, lutas e lutadores pelo nosso Elo${withNames(names, more)}.`,
  },
};
