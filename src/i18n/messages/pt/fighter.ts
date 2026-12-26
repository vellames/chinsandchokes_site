import type { Messages } from '..';

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name: string) => `${name}: cartel, estatísticas e todas as lutas`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name: string, record: string | null, fights: number) =>
      `${name}${record ? ` tem cartel profissional de ${record}` : ''}. ${fights} ${fights === 1 ? 'luta' : 'lutas'} round a round, com as papeletas oficiais e o nosso juiz de IA.`,
  },
  /** The main button. */
  compare: 'Comparar com outro lutador',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'O Elo ao longo dos anos',
    numbers: 'Estatísticas',
    teams: 'Equipes',
  },
  /** A chip and the title of its section. */
  everyFight: 'Todas as lutas',
  /** A chip and the title of its section. */
  keepExploring: 'Continue explorando',
  fights: {
    /** For a fighter with an Elo. "Por que" and "antes da próxima" are labels of the list under it. */
    elo: 'Quanto cada noite valeu no nosso Elo. Abra “Por que” para ver de onde vieram os pontos. “Antes da próxima” é o quanto o número se mexeu entre uma luta e outra: quando um adversário antigo vence, a luta contra ele passa a contar mais, e quando perde, menos.',
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      'As lutas em outras organizações também estão aqui. Elas contam no nosso Elo com 41% do peso de uma luta do UFC e aparecem em “Antes da próxima” e no número com que cada estreante chega.',
    older: (fights: number) =>
      fights === 1 ? 'Mostrar 1 luta mais antiga' : `Mostrar ${fights} lutas mais antigas`,
    note: 'Os pontos e o Elo depois da luta usam só o que tinha acontecido até aquela noite. Os resultados da mesma noite também contam, então de vez em quando uma vitória custa alguns pontos. Lutas sem resultado e desclassificações não contam. Os torneios antigos tinham várias lutas por noite: a mudança da noite inteira aparece na última.',
  },
  stories: (name: string) => `Matérias sobre ${name}`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name: string, rival: string) => `${name} x ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival: string, rank: number) =>
        `Quem o nosso Elo favorece hoje. ${rival} é o nosso nº ${rank}.`,
    },
    ranking: {
      title: (division: string) => `Ranking do ${division.toLowerCase()}`,
      note: (fighters: number) => `Todos os ${fighters} lutadores, pelo nosso Elo.`,
    },
    eras: {
      title: (division: string) => `Eras do ${division.toLowerCase()}`,
      note: 'Nosso nº 1 no fim de cada ano, ao lado das lutas pelo cinturão.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place: number) => `Nº ${place} entre os maiores Elos da história`,
      note: 'Veja os melhores números e as maiores zebras.',
    },
    disagreed: {
      title: 'Onde o nosso juiz de IA discordou',
      note: (decisions: number) =>
        `${decisions} ${decisions === 1 ? 'decisão' : 'decisões'} com outro vencedor.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: 'Lutador de artes marciais mistas',
    height: (inches: number) => `${inches} in`,
  },
};
