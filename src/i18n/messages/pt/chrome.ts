import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: 'Da trocação à luta agarrada',
  description:
    'Um Elo para cada lutador do UFC, um juiz de IA para cada round e as notícias de luta que importam.',
  skipToContent: 'Pular para o conteúdo',
  header: {
    sections: 'Seções',
    rankings: 'Rankings',
    fighters: 'Lutadores',
    compare: 'Comparar',
    aiJudge: 'Juiz de IA',
    news: 'Notícias',
    records: 'Recordes',
    eras: 'Eras',
    findFighter: 'Buscar lutador',
  },
  footer: {
    theme: 'Tema',
    explore: 'Explorar',
    follow: 'Siga',
    rss: 'Feed RSS',
    links: {
      rankings: 'Rankings pelo Elo',
      leagues: 'Rankings de PFL, KSW, Oktagon e Rizin',
      elo: 'Como funciona o nosso Elo',
      countries: 'Rankings por país',
      teams: 'Rankings por equipe',
      records: 'Melhores números e maiores zebras',
      numbers: 'Como as lutas terminam, e o nosso Elo conferido',
      eras: 'Quem mandou em cada categoria',
      fighters: 'Todos os lutadores',
      compare: 'Comparar dois lutadores',
      fights: 'Lutas, round a round',
      judge: 'Como funciona o nosso juiz de IA',
      judges: 'Os juízes do UFC em números',
      closest: 'As lutas mais apertadas',
      timeMachine: 'O ranking em qualquer dia',
      path: 'O caminho entre dois lutadores',
      daily: 'O lutador do dia',
      news: 'Notícias e análises',
    },
    /** `<credits>` wraps the words that link to the image credits. */
    legal: (siteName: string) =>
      `© ${siteName}. As fotos têm crédito em cada página, e os desenhos dos lutadores, em <credits>créditos das imagens</credits>. Dados das lutas: UFCalendar. Sem vínculo com o UFC: nosso Elo e nosso juiz de IA não são rankings nem papeletas oficiais.`,
  },
  notFound: {
    title: 'Bateu em desistência',
    text: 'Esta página não existe, ou a matéria saiu do ar.',
    home: 'Voltar para a página inicial',
  },
};
