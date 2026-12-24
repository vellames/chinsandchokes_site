import type { Messages } from '..';

const points = (n: number) => `${n} ${n === 1 ? 'ponto' : 'pontos'}`;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: 'As eras do UFC pelo Elo: quem mandou em cada categoria, ano a ano',
    description:
      'O nº 1 do nosso Elo no fim de cada ano, ao lado de quem tinha vencido a última luta pelo cinturão. Veja quem ficou mais tempo no topo em cada categoria do UFC.',
  },
  kicker: 'Eras · o nº 1 do nosso Elo, ano a ano',
  title: 'Quem mandou em cada categoria?',
  legend: {
    no1: {
      term: 'Nosso nº 1',
      text: 'O Elo mais alto da categoria no fim do ano, entre quem lutou nos 18 meses anteriores.',
    },
    era: {
      term: 'Uma era',
      text: (years: number) =>
        `O mesmo nº 1 por ${years} anos seguidos ou mais. Em verde-limão na linha do tempo.`,
    },
    none: {
      term: 'Sem era',
      text: (years: number) =>
        `Anos em que o nº 1 trocou de mãos antes de alguém ficar ${years} anos no posto. Em cinza na linha do tempo.`,
    },
  },
  empty: 'As eras aparecem aqui depois da primeira atualização do Elo.',
  men: 'Masculino',
  women: 'Feminino',
  /** Column headers of the list of divisions. */
  columns: { division: 'Categoria', now: 'Nosso nº 1 hoje', longest: 'Era mais longa' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year: number) => `Último ano com lutas: ${year}`,
    fresh: (year: number) => `No posto desde ${year}`,
    streak: (years: number, since: number) => `${years} anos seguidos, desde ${since}`,
  },
  longest: (years: number, from: number, to: number) => `${years} anos, de ${from} a ${to}`,
  noEra: {
    title: 'Nenhuma era ainda',
    text: (years: number) => `Ninguém ficou ${years} anos no posto`,
  },
  note: 'A linha do tempo começa no primeiro ano em que a categoria teve lutas nos nossos dados. Escolha uma categoria para ver cada ano, o Elo do nº 1 e quem tinha vencido a última luta pelo cinturão.',
  division: {
    /** `division` is the weight class: "Peso-leve". */
    metaTitle: (division: string) =>
      `As eras do ${division.toLowerCase()} do UFC: o nº 1 do nosso Elo, ano a ano`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 anos seguidos, de 2018 a 2020"). */
    metaDescription: (division: string, longest: { name: string; reign: string } | null) =>
      `Quem liderou o ${division.toLowerCase()} no fim de cada ano, ao lado de quem tinha vencido a última luta pelo cinturão.${longest ? ` Quem ficou mais tempo no topo foi ${longest.name}: ${longest.reign}.` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division: string) => `<eras>Eras</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: 'Categoria',
    title: (division: string) => `Quem mandou no ${division.toLowerCase()}?`,
    /** The label of the list of eras, for screen readers. */
    eras: 'As eras',
    /** The years of an era. Must stay short. */
    span: (from: number, to: number) => `${from} a ${to}`,
    asNo1: (years: number) => `${years} anos como nosso nº 1`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo: number, lead: number | null) =>
      `Melhor Elo em fim de ano: ${elo}${lead === null ? '' : ` · maior vantagem: ${points(lead)}`}`,
    line: {
      title: 'A história toda em uma linha',
      text: 'Um quadrado por ano. A fileira de cima é o nosso nº 1. A de baixo diz se esse mesmo nome também tinha vencido a última luta pelo cinturão da categoria.',
    },
    reigns: {
      title: 'Todos os nº 1, do mais recente ao mais antigo',
      text: 'Uma linha por lutador, em vez de uma por ano. Abra uma linha para ver cada ano.',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed: number, compared: number) => `${agreed} de ${compared}`,
        text: 'anos com luta pelo cinturão registrada em que o nosso nº 1 também tinha vencido a última.',
      },
      lead: {
        figure: points,
        text: (first: string, second: string, year: number) =>
          `foi a maior vantagem sobre o nosso nº 2: ${first} sobre ${second}, em ${year}.`,
      },
      names: {
        figure: (fighters: number) => `${fighters} ${fighters === 1 ? 'nome' : 'nomes'}`,
        text: (year: number | undefined) =>
          `no posto de nosso nº 1 ao fim de um ano, desde ${year ?? ''}.`,
      },
    },
    notes: {
      no1: '<strong>Nosso nº 1.</strong> O Elo mais alto logo depois da última luta de cada lutador, entre aqueles cuja última luta foi nesta categoria e no máximo 18 meses antes do fim do ano. Quem venceu a luta de título mais recente da categoria continua nela, mesmo depois de lutar em outra.',
      /** `<link>` goes to the page that explains our Elo. */
      title:
        '<strong>Última luta pelo cinturão.</strong> Quem venceu a luta pelo cinturão mais recente da categoria, cinturões interinos incluídos. Não acompanhamos cinturões que ficaram vagos ou foram retirados, então esse nome pode ser de alguém que já tinha saído da categoria. <link>Como funciona o nosso Elo</link>',
    },
  },
};
