import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'Compare dois lutadores do UFC',
    description:
      'Escolha dois lutadores: quem o nosso Elo favorece, os números lado a lado e os adversários em comum.',
  },
  title: 'Compare dois lutadores',
  intro:
    'Veja quem o nosso Elo favorece, os números lado a lado e o que aconteceu contra os adversários em comum.',
  same: 'É o mesmo nome duas vezes. Escolha outro para um dos lados.',
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name: string) => `Qual “${name}”?`,
  none: (name: string) =>
    `Não achamos ninguém com “${name}”. Confira a grafia ou tente só o sobrenome.`,
  /** Under a list of choices that was cut. */
  notListed: 'Não está na lista? Digite o nome completo.',
  topTwo: 'Nosso nº 1 contra nosso nº 2',
  versus: (a: string, b: string) => `${a} x ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a: string, b: string, favored: boolean) =>
        `${a} x ${b}: ${favored ? 'quem o nosso Elo favorece' : 'lado a lado'}`,
      description: (a: string, b: string) =>
        `${a} e ${b} lado a lado: Elo, cartel, envergadura, golpes, quedas e os adversários em comum.`,
    },
    /** The text that goes with a shared link. */
    share: (a: string, b: string, favored: boolean) =>
      `${a} x ${b}${favored ? ': quem vence?' : ', lado a lado'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'Nesta página',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'Lado a lado',
      /** Also the title of the section when they met once. */
      meetings: 'Já se enfrentaram',
      shared: 'Adversários em comum',
      latest: 'Últimas lutas',
      careers: 'O Elo ao longo dos anos',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times: number) => `Já se enfrentaram ${times} vezes`,
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    gaps: {
      title: 'Onde está a maior diferença',
      text: 'As maiores distâncias entre os dois lados, tiradas dos números abaixo.',
    },
    shared: {
      title: (opponents: number) =>
        opponents === 1 ? 'Um adversário em comum' : `${opponents} adversários em comum`,
      /** A column header: the opponent both fought. */
      against: 'Contra',
    },
    careers: {
      title: 'Duas carreiras no nosso Elo',
      text: 'Nosso Elo logo depois de cada luta.',
      /** The name of the chart, for screen readers. */
      chart: (a: string, b: string) => `Elo de ${a} e de ${b} depois de cada luta`,
    },
    chanceNote:
      'A chance vem só do nosso Elo: quem venceu quem, e como. Ele não sabe nada de estilos, lesões, idade nem de luta aceita em cima da hora. Em um teste com lutas desde 2021, os favoritos a quem demos de 60% a 70% venceram 66% das vezes. Não é dica de aposta.',
  },
};
