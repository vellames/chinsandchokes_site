import type { Messages } from '..';

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya x Strickland". */
    title: (matchup: string) => `${matchup}: as papeletas, round a round`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline: string, dek: string, event: string, day: string) =>
      `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event: string, division: string, isTitle: boolean, day: string) =>
    `<event>${event}</event> · ${isTitle ? `Luta pelo cinturão do ${division.toLowerCase()}` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: 'E se a luta fosse hoje?',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: 'Em uma faixa',
    scorecards: 'Papeletas',
    elo: 'Pontos de Elo',
  },
  /** A chip and the title of its section. */
  roundByRound: 'Round a round',
  /** A chip and the title of its section. */
  keepExploring: 'Continue explorando',
  strip: {
    title: 'A luta em uma faixa',
    text: 'Cada barra pende para o lado a quem o nosso juiz de IA deu o round. Quanto mais longa, mais certeza ele tinha.',
  },
  scorecards: {
    title: 'As papeletas',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: 'As papeletas quando a luta acabou',
  },
  wholeFight: 'A luta inteira',
  lesson: 'O que observar na próxima',
  stories: 'Matérias com os dois lutadores',
  more: (event: string) => `Mais do ${event}`,
  fullCard: 'Ver o card completo',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: 'Se a luta fosse hoje',
      note: 'Quem o nosso Elo favorece, e os números lado a lado.',
    },
    /** Under the name of each fighter. */
    fighter: 'O Elo ao longo dos anos, todas as lutas e as estatísticas.',
    ranking: {
      title: (division: string) => `Ranking do ${division.toLowerCase()}`,
      note: (fighters: number) => `Todos os ${fighters} lutadores, pelo nosso Elo.`,
    },
    eras: {
      title: (division: string) => `Eras do ${division.toLowerCase()}`,
      note: 'Nosso nº 1 no fim de cada ano, ao lado das lutas pelo cinturão.',
    },
    disagreed: {
      title: 'Mais decisões como esta',
      note: 'Todas as lutas em que o nosso juiz de IA viu outro vencedor.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place: number) => `Nº ${place} entre as maiores zebras`,
      note: 'Veja as vitórias que o nosso Elo menos esperava.',
    },
  },
};
