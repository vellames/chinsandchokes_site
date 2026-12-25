import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `Venceu ${opponent}.`;
  return outcome === 'loss' ? `Perdeu para ${opponent}.` : `Enfrentou ${opponent}.`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: 'As primeiras matérias estão a caminho',
  /** A number as a share, in large type. */
  percent: (value: number) => `${value}%`,
  /** For search engines and shared links. */
  meta: {
    title: 'Rankings do UFC pelo Elo e todas as lutas, round a round',
    description:
      'Quem é o melhor lutador do UFC? Nossos próprios rankings por Elo, categoria por categoria, e todas as lutas round a round, com as papeletas oficiais ao lado do nosso juiz de IA.',
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: 'Quem é o <best>melhor</best> lutador do UFC?',
    text: 'Cada lutador tem um número, o nosso Elo. Venceu, ele sobe. Venceu alguém forte, sobe mais.',
    howItWorks: 'Como o número funciona',
    compare: 'Comparar dois lutadores',
    leaders: 'Os melhores hoje, em qualquer peso',
    /**
     * Under a leader's name: the division, with the belt when the UFC's is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division: string, champion: boolean, form: string | null) => {
      const title = champion ? `Cinturão do ${division.toLowerCase()}` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed: number) => `Ver o top ${listed}, peso por peso`,
  },
  moves: {
    title: (event: string) => `Quem subiu e quem caiu no ${event}`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline: string | null, day: string) =>
      `${headline ? `${headline}. ` : ''}Pontos ganhos ou perdidos em ${day}.`,
    climbs: 'Maiores altas',
    drops: 'Maiores quedas',
    /** Who gained points: the result, then how the fight ended (`ending`, like "Decisão dividida"). */
    climbed: (outcome: Outcome, opponent: string, ending: string) =>
      `${against(outcome, opponent)} ${ending}`,
    /** Who lost points: the result, then today's Elo and, in our top 15, the place in the division. */
    dropped: (
      outcome: Outcome,
      opponent: string,
      elo: number,
      place: { rank: number; division: string } | null,
    ) =>
      `${against(outcome, opponent)} Agora ${elo}${place ? `, nº ${place.rank} no ${place.division.toLowerCase()}` : ''}`,
    seeAll: (fights: number) => `Ver todas as ${fights} lutas`,
  },
  eras: {
    kicker: 'Eras',
    title: 'Quem mandou em cada categoria?',
    /** `reign` is how long, from the domain: "3 anos seguidos, de 2018 a 2020". */
    text: (fighter: string, division: string, reign: string) =>
      `O nº 1 do nosso Elo no fim de cada ano, ao lado de quem venceu a última luta pelo cinturão. ${fighter} foi o nosso nº 1 no ${division.toLowerCase()}: ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter: string, reign: string) => `${fighter}, ${reign}`,
    more: 'Ver as eras',
  },
  question: {
    kicker: 'Dê o seu palpite',
    title: 'Quem chegou ao Elo mais alto?',
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event: string, day: string) => `depois do ${event}, ${day}`,
  },
  upset: {
    kicker: 'A maior zebra já registrada',
    title: (winner: string, loser: string, chance: number) =>
      `${winner} venceu ${loser}. Nosso Elo dava ${chance}% de chance a quem venceu.`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO no 1º round". */
    text: (ending: string, event: string, day: string) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: 'Onde o nosso juiz de IA discordou',
    text: 'Decisões recentes em que ele viu um vencedor diferente do dos juízes oficiais.',
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    roundByRound: 'Ver esta luta round a round',
    also: 'Ele também discordou aqui',
    /** Both come from the domain: "Strickland, decisão dividida" and "Chimaev 48–47". */
    cards: (official: string, ai: string | null) =>
      `Oficial: ${official}. Nosso juiz de IA: ${ai ?? ''}.`,
    every: 'Todas as lutas, round a round',
  },
  divisions: {
    title: 'Quem é o melhor em cada peso',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay: string | null) =>
      `A nossa ordem, com a posição de cada lutador no ranking do próprio UFC${officialDay ? ` de ${officialDay}` : ''} como referência.`,
    /** The name of the control that picks a division. */
    label: 'Categoria',
    full: (division: string) => `Ranking completo do ${division.toLowerCase()}`,
  },
  peaks: {
    title: 'Os maiores Elos da história',
    text: 'O melhor número de cada lutador.',
    when: (event: string, day: string) => `Depois do ${event}, ${day}`,
    more: 'Todos os recordes e as maiores zebras',
  },
  news: {
    title: 'Notícias e análises',
    all: 'Todas as matérias',
  },
};
