import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('fr');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: "L'UFC en chiffres\u00a0: comment finissent les combats, et notre Elo vérifié",
    description:
      'Comment finissent les combats UFC dans chaque catégorie et chaque année, et à quelle fréquence le combattant vers qui penchait notre Elo a vraiment gagné.',
  },
  title: "L'UFC en chiffres",
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights: number, since: string | null) =>
    `Comment finissent les combats, et à quelle fréquence le combattant vers qui penchait notre Elo a vraiment gagné.${since ? ` Sur ${count(fights)} combats depuis ${since}.` : ''}`,
  empty: 'Les chiffres apparaîtront ici après le premier import de combats.',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part: number) => `${(100 * part).toFixed(1).replace('.', ',')}\u00a0%`,
  elo: {
    title: 'Notre Elo voit-il juste\u00a0?',
    text: "Avant chaque combat, notre Elo donne des chances de victoire au chiffre le plus haut. S'il dit 60\u00a0%, ce combattant devrait gagner environ 6 combats sur 10. Voici ce qui s'est passé.",
    /** `share` is a percentage already written out: "64.2%". */
    favored: (share: string, fights: number) =>
      `Le combattant vers qui il penchait a gagné ${share} des ${count(fights)} combats.`,
    /** Column headers. */
    columns: {
      chance: 'Chances données',
      fights: 'Combats',
      said: 'Il disait',
      won: 'Victoires du favori',
    },
    /** A range of chances, in percent. */
    band: (from: number, to: number) =>
      to === 100 ? `${from}\u00a0% ou plus` : `${from}\u00a0% à ${to}\u00a0%`,
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights: number) =>
      `Uniquement les combats avec un vainqueur où les deux combattants avaient plus de ${nights} soirées notées derrière eux\u00a0: avant ça, un chiffre ne dit pas grand-chose. Chaque pourcentage n'utilise que ce qui s'était passé jusqu'à ce soir-là. Quand une ligne a peu de combats, quelques points de différence relèvent du hasard. Il dit vers qui penche notre Elo, pas qui va gagner, et ce n'est pas un conseil de pari. <link>Comment marche notre Elo</link>`,
  },
  divisions: {
    title: 'Comment finissent les combats dans chaque catégorie',
    text: 'Chez les hommes, plus la catégorie est lourde, plus les combats finissent par KO. «\u00a0Juges\u00a0» veut dire une décision ou un nul. Les quelques combats restants se sont terminés par disqualification.',
    /** Column header. */
    name: 'Catégorie',
  },
  years: {
    title: 'Comment finissent les combats, année par année',
    text: 'Les premières années comptaient peu de combats et, au début, pas de juges\u00a0: leurs chiffres font donc le yo-yo.',
    /** Column header. */
    name: 'Année',
  },
};
