import { formatNumber } from '@/core/format';
import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: "Les combats les plus serrés de l'histoire de l'UFC",
    description:
      'Les décisions qui ont le plus divisé les juges, avec le vainqueur vu par chacun, round par round.',
  },
  title: "Les combats les plus serrés de l'histoire",
  intro: (alike, split, rounds) => {
    const which = split === rounds ? `les ${rounds} rounds` : `${split} rounds sur ${rounds}`;
    return alike === 1
      ? `Un seul combat de nos données a divisé les juges sur ${which}.`
      : `${alike} combats de nos données ont divisé les juges sur ${which}. Voici celui qui a laissé le plus de doutes à notre juge IA.`;
  },
  empty: 'Les combats les plus serrés arrivent ici après le premier import.',
  where: (result, event, day) => `${result}. ${event}, ${day}.`,
  rounds: 'Qui a gagné chaque round',
  roundByRound: 'Voir round par round',
  list: {
    rest: 'La suite de la liste',
    titles: 'Les combats pour le titre les plus serrés',
    of: (name) => `Les plus serrés\u00a0: ${name}`,
    filter: 'Quels combats',
    all: 'Tous les combats',
    titleFights: 'Combats pour le titre',
    byDivision: 'Par catégorie',
    byYear: 'Par année',
    split: (split, rounds) => `${split} sur ${rounds}`,
    splitNote: 'rounds ont divisé les juges',
    sure: (percent) => `${percent}\u00a0%`,
    sureNote: 'certitude de notre juge IA',
    none: 'Aucun combat de ce type avec toutes les cartes dans nos données.',
  },
  note: (total) =>
    `Sur ${formatNumber(total, 'fr')} décisions avec les notes de chaque juge par round et celles de notre juge IA. Classées par nombre de rounds où les juges ont vu des vainqueurs différents, puis par le doute de notre juge IA. Serré ne veut pas dire faux.`,
};
