import type { Messages } from '..';

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name) => `Qui combat comme ${name}\u00a0?`,
    description: (name, other) =>
      `${other} a le style le plus proche, parmi tous ceux que nous comparons\u00a0: temps au sol, contrôle, frappes et takedowns côte à côte.`,
  },
  kicker: (name) => `Qui combat comme ${name}\u00a0?`,
  title: {
    star: (name) => `Parmi les stars, ${name} s'en approche le plus`,
    anyone: (name) => `${name} s'en approche le plus`,
  },
  closerThan: 'Plus proche que',
  men: (other, name, share) =>
    `${other} et ${name}\u00a0: un écart de style plus petit qu'avec ${share} des hommes que nous comparons.`,
  women: (other, name, share) =>
    `${other} et ${name}\u00a0: un écart de style plus petit qu'avec ${share} des femmes que nous comparons.`,
  notQuality: "Il s'agit de la façon de combattre, pas du niveau.",
  percent: (share) => `${share}\u00a0%`,
  habits: {
    title: 'Sept habitudes, côte à côte',
    intro:
      'Chaque ligne va du chiffre le plus bas au plus haut parmi tous ceux que nous comparons.',
    biggest: 'La plus grande différence',
    both: (a, one, b, other) => `${a}\u00a0: ${one}. ${b}\u00a0: ${other}.`,
  },
  habit: {
    ground: 'Temps au sol',
    control: 'Temps de contrôle',
    taken: 'Frappes encaissées',
    takedowns: 'Tentatives de takedown',
    submissions: 'Tentatives de soumission',
    head: 'Part des frappes à la tête',
    landed: 'Frappes touchées',
  },
  list: {
    stars: 'Les suivants',
    everyone: 'Les plus proches de tous',
    label: 'Avec qui comparer',
    elo: (elo) => `Elo de ${elo} ou plus`,
    all: 'Tout le monde',
    none: "Personne d'autre avec un Elo aussi haut à comparer. Essayez la liste avec tout le monde.",
  },
  more: {
    distance: 'Plus de temps à distance',
    clinch: 'Plus de temps au clinch',
    ground: 'Plus de temps au sol',
    head: 'Plus de frappes à la tête',
    body: 'Plus de frappes au corps',
    leg: 'Plus de frappes aux jambes',
    control: 'Plus de temps de contrôle',
    controlled: 'Plus de temps sous contrôle',
    landed: 'Touche plus souvent',
    taken: 'Encaisse plus de frappes',
    takedowns: 'Plus de tentatives de takedown',
    submissions: 'Plus de tentatives de soumission',
    knockdowns: 'Plus de knockdowns',
  },
  less: {
    distance: 'Moins de temps à distance',
    clinch: 'Moins de temps au clinch',
    ground: 'Moins de temps au sol',
    head: 'Moins de frappes à la tête',
    body: 'Moins de frappes au corps',
    leg: 'Moins de frappes aux jambes',
    control: 'Moins de temps de contrôle',
    controlled: 'Moins de temps sous contrôle',
    landed: 'Touche moins souvent',
    taken: 'Encaisse moins de frappes',
    takedowns: 'Moins de tentatives de takedown',
    submissions: 'Moins de tentatives de soumission',
    knockdowns: 'Moins de knockdowns',
  },
  about: {
    title: (name) => `Et ${name}\u00a0?`,
    text: (name, share) => `Plus proche que ${share}. Voici où ${name} s'écarte le plus\u00a0:`,
  },
  note: "D'après les rounds de ce site dont les positions ont été chronométrées, pour ceux qui ont au moins six combats et 40 minutes. Frappes, takedowns et soumissions sont par 15 minutes.",
};
