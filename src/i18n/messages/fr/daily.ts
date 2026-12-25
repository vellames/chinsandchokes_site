import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: "Combattant du jour\u00a0: devinez qui c'est à l'UFC",
    description:
      'Un nouveau nom à deviner chaque jour, en six essais. Chacun dit ce qui est juste et dans quel sens aller.',
  },
  empty: 'Le premier combattant du jour arrive après le premier import.',
  kicker: (day) => `Combattant du jour · ${day}`,
  traits: {
    division: 'Catégorie',
    country: 'Pays',
    stance: 'Garde',
    born: 'Naissance',
    debut: (promotion) => `Débuts ${promotion}`,
    best: 'Meilleur Elo',
  },
  facts: (wins, fights, promotion, best) =>
    `${wins} ${wins < 2 ? 'victoire' : 'victoires'} en ${fights} ${fights < 2 ? 'combat' : 'combats'} ${promotion}.${best === null ? '' : ` Meilleur Elo\u00a0: ${best}.`}`,
  teaser: {
    title: 'Qui est ce combattant\u00a0?',
    text: 'Un nom par jour, six essais. Le dessin devient plus net après chacun.',
    action: "Jouer aujourd'hui",
  },
};
