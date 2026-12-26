import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "des poids légers"; a list that isn't a weight class reads "en catchweight". */
const ofDivision = (division: string) =>
  /^poids /i.test(division) ? `des ${lower(division)}` : `en ${lower(division)}`;

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name: string) => `${name}\u00a0: palmarès, stats et tous les combats`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name: string, record: string | null, fights: number) =>
      `${name}${record ? `\u00a0: ${record} en professionnel` : ''}. ${fights} ${fights < 2 ? 'combat' : 'combats'} round par round, avec les cartes officielles des juges et notre juge IA.`,
  },
  /** The main button. */
  compare: 'Comparer à un autre combattant',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'Elo au fil des ans',
    numbers: 'Stats',
    teams: 'Équipes',
  },
  /** A chip and the title of its section. */
  everyFight: 'Tous les combats',
  /** A chip and the title of its section. */
  keepExploring: 'À explorer aussi',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: "Ce que chaque soirée a valu dans notre Elo. Ouvrez «\u00a0Pourquoi\u00a0» pour voir d'où viennent les points. «\u00a0Avant le suivant\u00a0» montre comment le chiffre a bougé entre deux combats\u00a0: quand un ancien adversaire gagne, le combat contre cet adversaire compte plus\u00a0; quand il perd, il compte moins.",
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      "Les combats dans d'autres organisations sont là aussi. Ils comptent dans notre Elo à 41\u00a0% du poids d'un combat de l'UFC, et ils apparaissent dans «\u00a0Avant le suivant\u00a0» et dans le chiffre avec lequel arrive une recrue.",
    older: (fights: number) =>
      fights < 2 ? 'Afficher 1 combat plus ancien' : `Afficher ${fights} combats plus anciens`,
    note: "Les points et l'Elo d'après n'utilisent que ce qui s'était passé jusqu'à ce soir-là. Les résultats du même soir comptent aussi\u00a0: il arrive donc, de temps en temps, qu'une victoire coûte quelques points. Les no contests et les disqualifications ne comptent pas. Les vieux tournois avaient plusieurs combats par soirée\u00a0: la variation de toute la soirée figure sur le dernier.",
  },
  stories: (name: string) => `Articles sur ${name}`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name: string, rival: string) => `${name} vs ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival: string, rank: number) =>
        `Vers qui penche notre Elo aujourd'hui. ${rival} est notre n°\u00a0${rank}.`,
    },
    ranking: {
      title: (division: string) => `Classement ${ofDivision(division)}`,
      note: (fighters: number) => `Les ${fighters} combattants, selon notre Elo.`,
    },
    eras: {
      title: (division: string) => `Ères ${ofDivision(division)}`,
      note: 'Notre n°\u00a01 à la fin de chaque année, à côté des combats pour le titre.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place: number) => `N°\u00a0${place} des Elo les plus hauts de l'histoire`,
      note: 'Voyez les meilleurs chiffres et les plus grosses surprises.',
    },
    disagreed: {
      title: "Là où notre juge IA n'était pas d'accord",
      note: (decisions: number) =>
        `${decisions} ${decisions < 2 ? 'décision' : 'décisions'} avec un autre vainqueur.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: 'Athlète de MMA',
    height: (inches: number) => `${inches} in`,
  },
};
