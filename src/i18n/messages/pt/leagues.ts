import type { Messages } from '..';
import { formatNumber } from '@/core/format';

const number = (value: number) => formatNumber(value, 'pt');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'Quem é o melhor fora do UFC? Rankings de PFL, KSW, Oktagon e Rizin',
    description:
      'Nossos próprios rankings de PFL, KSW, Oktagon e Rizin, categoria por categoria, só com resultados.',
  },
  empty: {
    title: 'Os rankings estão a caminho',
    text: 'As primeiras listas chegam aqui em breve.',
  },
  /** The way back to the UFC rankings. */
  ufc: 'Rankings do UFC',
  title: 'Além do UFC',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day: string) =>
    `Quem é o melhor no PFL, no KSW, no Oktagon e no Rizin? O mesmo Elo dos nossos rankings do UFC, só com resultados. Lutas até ${day}.`,
  /** The label of the links to each promotion. */
  promotions: 'Organizações',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent: number, fights: number, since: number) =>
    `Desde ${since}, o favorito do nosso Elo venceu ${percent}% de ${number(fights)} lutas.`,
  /** The title of the list of leaders. */
  leaders: (name: string) => `Nº 1 de cada categoria do ${name}`,
  seeAll: (name: string) => `Ver os rankings do ${name}`,
  how: {
    title: 'Quem entra',
    who: 'É preciso ter duas lutas na organização, a última nos últimos 18 meses, e nenhuma luta depois em outro lugar que a gente conheça. Uma categoria precisa de cinco nomes assim.',
    missing:
      'Testamos os números em lutas passadas, usando só o que tinha acontecido antes de cada uma. Quem acabou de se aposentar ou de trocar de organização ainda pode aparecer.',
    link: 'Como funciona o nosso Elo',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name: string) => `Rankings do ${name} pelo Elo`,
    metaDescription: (name: string, divisions: number) =>
      `Os melhores do ${name} em ${divisions} categorias, pelo nosso Elo: só com resultados e com a margem de cada número.`,
    all: 'Todas as organizações',
    title: (name: string) => `Rankings do ${name}`,
    intro: (name: string, day: string) =>
      `O top 10 de cada categoria pelo nosso Elo. Ele conta todas as lutas profissionais que conhecemos, não só as do ${name}. Lutas até ${day}.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points: number) =>
      `O número embaixo de cada Elo é a margem. Em duas de cada três vezes, o nível real deve estar dentro dela. Aqui ela costuma ser de uns ±${points}, então vizinhos na lista muitas vezes estão em empate técnico.`,
    note: 'O cartel conta só as lutas nesta organização. A página de quem já lutou no UFC mostra o Elo depois da última luta lá, então o número pode ser diferente.',
  },
  table: {
    fighter: 'Lutador',
    elo: 'Nosso Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record: string, day: string) => `${record} aqui, última luta em ${day}`,
  },
};
