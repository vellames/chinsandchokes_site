import type { Messages } from '..';

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'Thème',
    system: 'Système',
    light: 'Clair',
    dark: 'Sombre',
    lightTheme: 'Thème clair',
    darkTheme: 'Thème sombre',
  },
  language: 'Langue',
  error: {
    kicker: 'Il y a eu un problème',
    title: 'Retour debout',
    text: 'Impossible de charger cette page. Réessayez dans un instant.',
    retry: 'Réessayer',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak: number, when: string) => `Pic\u00a0: ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right: boolean, name: string, points: number) =>
      `${right ? 'Bien vu' : 'Pas cette fois'}. ${name} a atteint un pic plus haut de ${points} ${points < 2 ? 'point' : 'points'}.`,
    sideBySide: 'Voir les deux côte à côte',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name: string) =>
      `Elo après chaque combat\u00a0: ${name}. Utilisez les flèches gauche et droite pour le lire combat par combat.`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point: {
      day: string;
      result: string;
      opponent: string;
      elo: number;
      change: string;
    }) =>
      `${point.day}\u00a0: ${point.result} contre ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Win vs. Islam Makhachev". */
    versus: (result: string, opponent: string) => `${result} vs ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo: number) => `Elo ${elo} ce soir-là`,
    /** Next to the change of the night: "+12 to Elo 1650". */
    toElo: (elo: number) => `pour un Elo de ${elo}`,
    roundByRound: 'Round par round',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Victoire',
    lostOrDrew: 'Défaite ou nul',
    titleWon: 'Titre gagné',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Afficher',
    /** What a screen reader says of a button: "UFC, 12 fights". */
    option: (label: string, count: number) =>
      `${label}, ${count.toLocaleString('fr')} ${count < 2 ? 'combat' : 'combats'}`,
  },
  roundExplorer: {
    choose: 'Choisir un round',
    round: (number: number) => `Round ${number}`,
    /** The tab itself: as short as it gets. */
    tab: (number: number) => `R${number}`,
  },
  shareBar: {
    send: 'Envoyer à un ami',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Lien copié',
  },
};
