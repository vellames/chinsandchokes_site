import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "des poids légers"; a list that isn't a weight class reads "en catchweight". */
const ofDivision = (division: string) =>
  /^poids /i.test(division) ? `des ${lower(division)}` : `en ${lower(division)}`;

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup: string) => `${matchup}\u00a0: les cartes des juges, round par round`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline: string, dek: string, event: string, day: string) =>
      `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event: string, division: string, isTitle: boolean, day: string) =>
    `<event>${event}</event> · ${isTitle ? `Combat pour le titre ${ofDivision(division)}` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: "Et si ce combat avait lieu aujourd'hui\u00a0?",
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: "En un coup d'œil",
    scorecards: 'Cartes des juges',
    elo: 'Points Elo',
  },
  /** A chip and the title of its section. */
  roundByRound: 'Round par round',
  /** A chip and the title of its section. */
  keepExploring: 'À explorer aussi',
  strip: {
    title: "Le combat en un coup d'œil",
    text: 'Chaque barre penche vers le combattant à qui notre juge IA a donné le round. Plus elle est longue, plus il en était sûr.',
  },
  scorecards: {
    title: 'Les cartes des juges',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: "Les cartes au moment de l'arrêt",
  },
  wholeFight: 'Tout le combat',
  lesson: 'À surveiller la prochaine fois',
  stories: 'Articles sur ces deux noms',
  more: (event: string) => `Autres combats\u00a0: ${event}`,
  fullCard: 'Voir toute la carte',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: "S'il avait lieu aujourd'hui",
      note: 'Vers qui penche notre Elo, et les chiffres côte à côte.',
    },
    /** Under the name of each fighter. */
    fighter: 'Elo au fil des ans, tous les combats et les stats.',
    ranking: {
      title: (division: string) => `Classement ${ofDivision(division)}`,
      note: (fighters: number) => `Les ${fighters} combattants, selon notre Elo.`,
    },
    eras: {
      title: (division: string) => `Ères ${ofDivision(division)}`,
      note: 'Notre n°\u00a01 à la fin de chaque année, à côté des combats pour le titre.',
    },
    disagreed: {
      title: 'Autres décisions de ce genre',
      note: 'Tous les combats où notre juge IA a vu un autre vainqueur.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place: number) => `N°\u00a0${place} des plus grosses surprises`,
      note: 'Voyez les victoires que notre Elo attendait le moins.',
    },
  },
};
