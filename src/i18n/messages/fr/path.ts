import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: "Le chemin de la victoire\u00a0: d'un combattant UFC à n'importe quel autre",
    description:
      'A a battu B, qui a battu C\u00a0: la plus courte chaîne de victoires entre deux combattants UFC. Matt Serra rejoint Jon Jones en quatre.',
  },
  kicker: 'Le chemin de la victoire',
  title: 'Qui a battu qui a battu…',
  intro:
    "Choisissez deux noms. Nous cherchons la plus courte chaîne de victoires de l'un à l'autre.",
  found: {
    title: (from, to, steps) =>
      steps === 1 ? `${from} a battu ${to}` : `${from} a battu ${to}, en ${steps} étapes`,
    text: (steps, met) =>
      steps === 1
        ? 'Aucun détour\u00a0: celui-là a vraiment eu lieu.'
        : `Une chaîne de ${steps} victoires, l'une après l'autre.${met ? '' : ' Sur ce site, les deux ne se sont jamais affrontés.'}`,
  },
  none: {
    title: (from, to) => `Aucun chemin entre ${from} et ${to}`,
    text: "On suit chaque victoire, puis les victoires des battus, et on n'y arrive jamais.",
    reverse: "Essayer dans l'autre sens",
  },
  form: { from: 'De', to: 'À', submit: 'Trouver le chemin' },
  beat: 'a battu',
  where: (event, day) => `${event}, ${day}`,
  more: {
    title: "D'autres chemins étranges",
    pair: (from, to) => `${from} → ${to}`,
    through: (names) => `En passant par ${names}`,
    steps: (steps) => `${steps} ${steps === 1 ? 'étape' : 'étapes'}`,
    surprise: 'Surprenez-moi',
  },
  note: "Toujours le chemin le plus court, avec les résultats officiels des combats de ce site. Toutes les paires n'en ont pas. C'est un jeu\u00a0: il ne dit rien de qui gagnerait.",
};
