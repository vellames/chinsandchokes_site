import type { Messages } from '..';

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: "Machine à remonter le classement UFC\u00a0: n'importe quel jour depuis 1993",
    description:
      "Choisissez un jour et une catégorie\u00a0: qui menait notre Elo, avec les seuls résultats connus ce jour-là, et sa place aujourd'hui.",
  },
  empty: 'La machine à remonter le temps démarre après le premier import.',
  kicker: (division) => `Machine à remonter le temps · ${division}`,
  title: (day) => `Le classement au ${day}`,
  lead: (first, points, second) =>
    points === 0
      ? `${first} et ${second} partageaient le meilleur Elo.`
      : `${first} était n°\u00a01, ${points} ${points === 1 ? 'point' : 'points'} devant ${second}.`,
  alone: (first) => `Il n'y avait que ${first} dans la liste.`,
  future: (names, count) =>
    count === 1
      ? `Juste derrière, ${names}\u00a0: un futur n°\u00a01.`
      : `Juste derrière, ${names}\u00a0: de futurs n°\u00a01.`,
  moved: (first, last) =>
    `Nos combats vont du ${first} au ${last}. Voici le jour le plus proche que nous ayons.`,
  bar: {
    title: 'Notre n°\u00a01 à cette date, année par année',
    run: (name, from, to) => (from === to ? `${name}, ${from}` : `${name}, de ${from} à ${to}`),
  },
  days: {
    label: 'Choisissez un jour',
    before: 'Mois précédent',
    after: 'Mois suivant',
    any: "Votre anniversaire, ou n'importe quel jour",
    go: 'Voir',
  },
  divisions: 'Catégories',
  list: {
    title: (division) => `${division}, ce jour-là`,
    columns: "Elo ce jour-là, puis place aujourd'hui",
    none: "Personne n'avait combattu à ce poids dans les 18 mois précédant ce jour.",
    rank: (rank) => `N°\u00a0${rank}`,
    moved: (places) => (places === 0 ? 'Même place' : places > 0 ? `+${places}` : `−${-places}`),
    retired: 'Carrière terminée',
    unranked: 'Hors classement',
    lastFought: (month) => `Dernier combat\u00a0: ${month}`,
  },
  note: (ranked) =>
    `La dernière colonne donne la place de chaque nom dans notre classement d'aujourd'hui. La liste compte ceux qui avaient combattu dans les 18 mois précédant ce jour, avec les seuls résultats connus alors\u00a0: ${ranked} ${ranked === 1 ? 'nom' : 'noms'} à ce poids.`,
};
