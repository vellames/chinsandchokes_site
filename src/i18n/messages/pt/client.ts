import type { Messages } from '..';

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'Tema',
    system: 'Sistema',
    light: 'Claro',
    dark: 'Escuro',
    lightTheme: 'Tema claro',
    darkTheme: 'Tema escuro',
  },
  language: 'Idioma',
  error: {
    kicker: 'Algo deu errado',
    title: 'O árbitro mandou levantar',
    text: 'Não conseguimos carregar esta página. Tente de novo daqui a pouco.',
    retry: 'Tentar de novo',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "depois do UFC 254, 24 de out. de 2020". */
    peak: (peak: number, when: string) => `Auge de ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right: boolean, name: string, points: number) =>
      `${right ? 'Acertou' : 'Não foi desta vez'}. O auge de ${name} foi ${points} ${points === 1 ? 'ponto' : 'pontos'} mais alto.`,
    sideBySide: 'Ver os dois lado a lado',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name: string) =>
      `Elo de ${name} depois de cada luta. Use as setas para a esquerda e para a direita para ler luta por luta.`,
    /** Read aloud for the picked fight. `result` ("Vitória"), `change` ("+12") and `day` come ready. */
    announce: (point: {
      day: string;
      result: string;
      opponent: string;
      elo: number;
      change: string;
    }) =>
      `${point.day}: ${point.result} contra ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Vitória x Islam Makhachev". */
    versus: (result: string, opponent: string) => `${result} x ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo: number) => `Elo ${elo} naquela noite`,
    /** Next to the change of the night: "+12, para Elo 1650". */
    toElo: (elo: number) => `para Elo ${elo}`,
    roundByRound: 'Round a round',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Venceu',
    lostOrDrew: 'Perdeu ou empatou',
    titleWon: 'Venceu pelo cinturão',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Mostrar',
    /** What a screen reader says of a button: "UFC, 12 lutas". */
    option: (label: string, count: number) =>
      `${label}, ${count.toLocaleString('pt-BR')} ${count === 1 ? 'luta' : 'lutas'}`,
  },
  roundExplorer: {
    choose: 'Escolha um round',
    round: (number: number) => `Round ${number}`,
    /** The tab itself: as short as it gets. */
    tab: (number: number) => `R${number}`,
  },
  daily: {
    title: 'Quem é o lutador?',
    intro:
      'Seis palpites. Lima quer dizer que você acertou. A seta diz se a resposta é maior ou menor.',
    solved: (guesses) =>
      `Acertou em ${['um', 'dois', 'três', 'quatro', 'cinco', 'seis'][guesses - 1] ?? guesses}`,
    lost: (name) => `Era ${name}`,
    picture: 'O desenho borrado do lutador do dia',
    sharper: 'O desenho fica mais nítido a cada palpite.',
    field: 'Diga um nome',
    submit: 'Palpitar',
    left: (guesses) => (guesses === 1 ? 'Resta 1 palpite' : `Restam ${guesses} palpites`),
    unknown: (name) => `Não achamos “${name}”. Escolha um nome da lista.`,
    repeated: (name) => `Você já tentou ${name}.`,
    failed: 'O palpite não foi enviado. Tente de novo.',
    yourGuesses: 'Seus palpites',
    guess: (number) => `Palpite ${number}`,
    higher: 'a resposta é maior',
    lower: 'a resposta é menor',
    right: 'certo',
    wrong: 'errado',
    seeFights: 'Ver todas as lutas',
    card: 'Seu cartão para compartilhar. Ele não entrega o nome.',
    share: 'Compartilhar o cartão',
    copied: 'Cartão copiado',
    shared: (day, score) => `Lutador do dia, ${day}: ${score}/6`,
    next: (hours, minutes) => `Próximo lutador em ${hours} h ${minutes} min`,
    run: 'Sua sequência',
    inARow: 'Dias seguidos',
    solvedOf: 'Acertos',
    ofPlayed: (solved, played) => `${solved} de ${played}`,
    best: 'Melhor',
    guesses: (count) => `${count} ${count === 1 ? 'palpite' : 'palpites'}`,
    note: 'Fica só neste navegador. Sem conta. Um nome novo todo dia à meia-noite de Nova York.',
  },
  shareBar: {
    send: 'Mandar para um amigo',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Link copiado',
  },
};
