import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: "Comparer deux combattants de l'UFC",
    description:
      'Choisissez deux combattants\u00a0: vers qui penche notre Elo, les chiffres côte à côte et les adversaires en commun.',
  },
  title: 'Comparer deux combattants',
  intro:
    "Voyez vers qui penche notre Elo, les chiffres côte à côte, et ce qui s'est passé contre les adversaires en commun.",
  same: "C'est deux fois le même nom. Choisissez quelqu'un d'autre pour l'un des deux côtés.",
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name: string) => `Quel «\u00a0${name}\u00a0»\u00a0?`,
  none: (name: string) =>
    `Aucun combattant ne correspond à «\u00a0${name}\u00a0». Vérifiez l'orthographe, ou essayez seulement le nom de famille.`,
  /** Under a list of choices that was cut. */
  notListed: 'Pas dans la liste\u00a0? Tapez le nom complet.',
  topTwo: 'Notre n°\u00a01 contre notre n°\u00a02',
  versus: (a: string, b: string) => `${a} vs ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a: string, b: string, favored: boolean) =>
        `${a} vs ${b}\u00a0: ${favored ? 'vers qui penche notre Elo' : 'côte à côte'}`,
      description: (a: string, b: string) =>
        `${a} et ${b} côte à côte\u00a0: Elo, palmarès, allonge, frappes, takedowns et adversaires en commun.`,
    },
    /** The text that goes with a shared link. */
    share: (a: string, b: string, favored: boolean) =>
      `${a} vs ${b}${favored ? '\u00a0: qui gagne\u00a0?' : ', côte à côte'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'Sur cette page',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'Fiche comparative',
      /** Also the title of the section when they met once. */
      meetings: 'Déjà un duel',
      shared: 'Adversaires en commun',
      latest: 'Derniers combats',
      careers: 'Elo au fil des ans',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times: number) => `Déjà ${times} duels`,
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    gaps: {
      title: 'Les plus gros écarts',
      text: "Là où l'écart entre les deux est le plus large, d'après les chiffres ci-dessous.",
    },
    shared: {
      title: (opponents: number) =>
        opponents < 2 ? 'Un adversaire en commun' : `${opponents} adversaires en commun`,
      /** A column header: the opponent both fought. */
      against: 'Contre',
    },
    careers: {
      title: 'Deux carrières dans notre Elo',
      text: 'Notre Elo juste après chaque combat.',
      /** The name of the chart, for screen readers. */
      chart: (a: string, b: string) => `Elo après chaque combat\u00a0: ${a} et ${b}`,
    },
    chanceNote:
      "Les chances viennent uniquement de notre Elo\u00a0: qui a battu qui, et comment. Il ne sait rien des styles, des blessures, de l'âge ou des combats acceptés au dernier moment. Dans un test sur les combats depuis 2021, les favoris à qui nous donnions 60\u00a0% à 70\u00a0% ont gagné 66\u00a0% du temps. Ce n'est pas un conseil de pari.",
  },
};
