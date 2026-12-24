import type { Messages } from '..';

/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo: Messages['elo'] = {
  title: 'Comment marche notre Elo',
  dek: 'Un chiffre par combattant, construit uniquement sur les résultats\u00a0: qui a battu qui, et comment. Voici ce qui le fait bouger, avec de vrais combats.',
  metaDescription:
    "Comment nous notons chaque combattant de l'UFC\u00a0: ce que vaut une victoire, pourquoi une surprise compte plus, ce que change une longue absence et ce que le chiffre ne voit pas, avec de vrais combats UFC en exemple.",
  /** `day` is a date, already written out. */
  updated: (day: string) => `Mis à jour le ${day}`,
  short: {
    title: 'La version courte',
    what: "L'Elo est un système de classement venu des échecs. Chaque combattant a un chiffre. Une victoire, il monte\u00a0; une défaite, il baisse. Battre quelqu'un de fort le fait beaucoup monter. Battre quelqu'un qu'on devait battre le fait à peine bouger.",
    start:
      'Tout le monde démarre à 1500 à son premier combat ici. Personne ne vote, et aucun combattant ne reçoit de bonus pour une ceinture, un nom ou un highlight. Le chiffre sait seulement qui a affronté qui, qui a gagné, et comment.',
    points: [
      "Une surprise fait plus bouger le chiffre qu'une victoire que tout le monde attendait.",
      "Un finish (KO ou soumission) de celui qui menait déjà compte plus qu'une décision serrée.",
      "Gagnez nettement et vous restez devant l'adversaire battu.",
      'Les vieux combats sont relus à chaque nouveau résultat.',
      "Une longue absence rend un chiffre plus facile à faire bouger, jusqu'à un certain point.",
    ],
    rest: 'Le reste de cette page les reprend un par un.',
  },
  gap: {
    title: 'Ce que veut dire un écart de points',
    intro:
      "Le chiffre seul ne dit pas grand-chose. Ce qui compte, c'est l'écart entre deux combattants\u00a0: plus il est grand, plus le mieux noté devrait gagner souvent.",
    /** The label of the table, for screen readers. */
    table: "Chances de victoire selon l'écart d'Elo",
    /** Column headers. */
    columns: { gap: 'Écart', chance: 'Chances du mieux noté' },
    points: (gap: number) => `${gap} points`,
    percent: (value: number) => `${value}\u00a0%`,
    coinFlip:
      "Donc 50 points d'écart, c'est proche d'un pile ou face. Ne cherchez pas trop à savoir qui est n°\u00a03 et qui est n°\u00a04 quand leurs chiffres se touchent presque.",
    chess:
      "Aux échecs, 400 points veulent dire que le favori gagne dix parties pour une défaite. En MMA, des favoris de cette taille gagnent bien moins souvent\u00a0: un seul coup de poing termine un combat. Nous l'avons mesuré sur les combats UFC de 2012 à 2020, et il faut ici 900 points pour arriver à dix victoires pour une défaite. Ça s'est confirmé sur les combats disputés depuis.",
    /** `<link>` goes to the page that checks our Elo against the results. */
    favors:
      "Il dit vers qui penche notre Elo, pas qui va gagner, et ce n'est pas un conseil de pari. <link>La fréquence à laquelle notre Elo voit juste</link> est vérifiée au grand jour, année par année.",
  },
  surprise: {
    title: 'Une surprise fait plus bouger le chiffre',
    text: "Avant chaque combat, les deux chiffres disent déjà qui devrait gagner. Le résultat est comparé à cette attente. Un favori qui gagne a fait ce qu'on attendait et prend peu de points. Un outsider qui gagne a donné tort aux chiffres, et ils bougent beaucoup.",
    serra: {
      title: 'Matt Serra vs Georges St-Pierre',
      result: 'Serra par KO, round 1',
      text: 'Notre Elo donnait 16\u00a0% de chances à Serra. Le champion a été stoppé dès le premier round, et une seule soirée a valu 420 points.',
    },
    jones: {
      title: 'Jon Jones vs Dominick Reyes',
      result: 'Jones par décision unanime',
      text: "Jones avait presque 600 points d'avance et a gagné une décision serrée. Une défense de titre, et elle a valu 11 points.",
    },
  },
  how: {
    title: 'La manière de gagner compte',
    intro:
      "Toutes les victoires ne disent pas la même chose d'un combattant. Chaque résultat a donc un poids. Voici combien compte chaque type, sur 100.",
    /** The kinds of result, each next to how much it counts. */
    weights: {
      clearFinish: 'Finish de celui qui menait nettement',
      typicalFinish: 'Un finish classique',
      evenFinish: 'Finish dans un combat équilibré',
      comebackFinish: 'Finish en renversant le combat, quand le vainqueur était nettement derrière',
      wideDecision: 'Décision, tous les rounds sur toutes les cartes (30-27)',
      closeDecision: "Décision, un round d'écart sur toutes les cartes (29-28)",
      splitDecision: 'Décision partagée',
      draw: 'Nul',
    },
    decisions:
      "<strong>Les décisions.</strong> Nous lisons les trois cartes des juges. Plus l'écart y est large, plus la victoire compte. Dans une décision partagée, les juges eux-mêmes n'étaient pas d'accord\u00a0: elle fait donc à peine bouger le chiffre. Un no contest ne compte pas du tout.",
    /** `<link>` goes to the page that explains our AI judge. */
    finishes:
      "<strong>Les finishs.</strong> Un KO ou une soumission compte selon qui menait jusque-là. Pour le savoir, un modèle entraîné sur de vraies cartes de juges lit les stats de chaque round, sur la même idée que <link>notre juge IA</link>. Le coup final lui-même est laissé de côté\u00a0: la question, c'est qui était devant avant qu'il ne touche.",
    comeback:
      "Pourquoi compter moins un renversement de situation\u00a0? Un combattant qui perdait tous les rounds et a trouvé un seul coup a moins montré qu'un combattant qui a dominé, puis fini. Et ça prédit mieux\u00a0: quand nous l'avons testé sur les combats suivants, compter les finishs de cette façon a rendu plus justes les chances que donne notre Elo.",
    same: "Les deux mêmes combattants, à huit mois d'écart, montrent la différence.",
    first: {
      title: 'Islam Makhachev vs Alexander Volkanovski',
      result: 'Makhachev par décision unanime',
      text: 'Une décision serrée\u00a0: deux juges avaient 48-47. Elle a compté 26 sur 100.',
    },
    second: {
      title: 'Islam Makhachev vs Alexander Volkanovski 2',
      result: 'Makhachev par KO, round 1',
      text: 'Un KO au premier round a compté 89 sur 100. Cette fois, notre Elo penchait pour Makhachev, et la victoire a quand même valu plus que la première.',
    },
    silva: {
      title: 'Anderson Silva vs Chael Sonnen',
      result: 'Silva par soumission, round 5',
      text: "Sonnen gagnait tous les rounds, puis s'est fait prendre en soumission au cinquième. Elle a compté 2 sur 100. Silva a gardé la ceinture et pris 3 points.",
    },
  },
  clear: {
    title: 'Une victoire nette vous garde devant',
    rule: "Un classement qui place un combattant derrière quelqu'un qu'il vient de battre nettement, ça sonne faux. Une victoire nette vient donc avec une règle\u00a0: le chiffre du vainqueur doit rester au-dessus de celui du perdant.",
    means: "Nette, ça veut dire une décision unanime, ou un finish quand on n'était pas derrière.",
    ends: "La règle s'arrête dès que l'une de ces choses arrive\u00a0:",
    endings: [
      'le vainqueur perd un combat',
      "les deux s'affrontent à nouveau",
      "l'un des deux change de catégorie",
      'deux ans passent',
    ],
    others:
      'Une décision partagée, une décision majoritaire et un finish en renversant le combat ne la déclenchent pas. Ils comptent quand même, avec leur poids normal.',
    yan: {
      title: 'Petr Yan vs Merab Dvalishvili 3',
      result: 'Yan par décision unanime',
      text: "Les cartes étaient serrées\u00a0: la victoire n'a donc compté que 16 sur 100. Mais les trois juges avaient Yan, et ça en fait une victoire nette. Yan est arrivé avec 26 points de retard sur Dvalishvili et reparti avec 56 d'avance.",
    },
  },
  old: {
    title: 'Les vieux combats nous apprennent encore des choses',
    again:
      "L'Elo classique se met à jour après un combat et ne regarde plus jamais en arrière. Le nôtre, si. À chaque nouveau résultat, nous notons à nouveau tous les combats de l'histoire de l'UFC, tous ensemble.",
    between:
      "C'est pour ça qu'un chiffre peut bouger entre deux combats. Si l'adversaire que vous avez battu enchaîne les victoires, votre victoire valait plus qu'il n'y paraissait, et votre chiffre monte pendant que vous êtes à la maison.",
    khabib: {
      title: 'Khabib Nurmagomedov, deux ans sans combattre',
      result: "D'avril 2014 à avril 2016",
      text: "Khabib a battu Rafael dos Anjos en avril 2014 et n'a plus combattu pendant deux ans. Pendant ce temps, dos Anjos a gagné cinq combats de suite et pris le titre des poids légers. Chacune de ces victoires a rendu celle de Khabib plus belle.",
    },
    thatNight:
      "Sur la page d'un combat, l'Elo avant et après est le chiffre tel qu'il était ce soir-là, avec seulement les combats disputés jusque-là. Il n'emprunte jamais rien au futur.",
  },
  away: {
    title: 'Les longues absences',
    text: "Les gens changent. Un combattant qui revient après une longue coupure peut être meilleur, moins bon ou juste plus vieux. Plus l'écart entre deux combats est long, moins l'ancien chiffre retient le nouveau, et plus le combat du retour peut le faire bouger.",
    ceiling:
      "Ça s'arrête à trois ans. Une absence de neuf ans est traitée comme une absence de trois. La plupart des longues coupures à l'UFC sont des carrières menées ailleurs, que nous ne voyons pas, et non des inconnus qui débarquent.",
    horiguchi: {
      title: 'Kyoji Horiguchi vs Tagir Ulanbekov',
      result: 'Horiguchi par soumission, round 3',
      text: "Horiguchi a quitté l'UFC en 2016 et y est revenu neuf ans plus tard. Une seule victoire a valu 210 points, plus du double d'une victoire classique. Sans plafond sur la durée d'absence, ça aurait fait 307.",
    },
  },
  ranked: {
    title: 'Qui entre au classement',
    intro: 'Chaque combattant a un chiffre. Pour figurer dans un classement, il faut\u00a0:',
    needs: [
      'trois combats UFC',
      'un combat dans les 18 derniers mois',
      "ne pas avoir pris sa retraite ni quitté l'UFC",
    ],
    division:
      'Un combattant est classé dans la catégorie de son dernier combat. Le pound for pound (toutes catégories confondues), ce sont simplement les chiffres les plus hauts toutes catégories réunies, avec une liste pour les hommes et une pour les femmes.',
    active:
      "Un combattant en activité affiche son chiffre d'aujourd'hui. Tous les autres affichent le chiffre d'après leur dernier combat UFC.",
    only: "Seuls comptent les combats à l'UFC, aux Contender Series et à Road to UFC. C'est notre propre classement, pas celui de l'UFC. Nous montrons le classement de l'UFC à côté du nôtre uniquement pour que vous puissiez comparer. Il n'entre jamais dans nos chiffres.",
  },
  blind: {
    title: "Ce qu'il ne voit pas",
    items: [
      '<strong>Les combats hors UFC.</strong> Une recrue avec une longue carrière ailleurs démarre à 1500 comme tout le monde\u00a0: son chiffre peut donc démarrer trop bas.',
      "<strong>Tout ce qui n'est pas un résultat.</strong> Les blessures, l'âge, une coupe de poids ratée, un combat accepté une semaine avant\u00a0: le chiffre n'en sait rien.",
      "<strong>Les styles.</strong> Il n'a qu'un chiffre par combattant. Il ne peut pas dire qu'un lutteur est un mauvais match-up pour tel striker.",
      '<strong>Une nouvelle catégorie.</strong> Le chiffre suit le combattant. Il ne sait pas ce que changeront 15 livres de plus (environ 7 kilos).',
      '<strong>Les combattants avec peu de combats.</strong> Après deux ou trois combats, un chiffre est une estimation grossière. Il se stabilise à chaque combat.',
    ],
  },
  chess: {
    title: "Pourquoi ce n'est pas tout à fait l'Elo des échecs",
    /** `<link>` goes to the paper of the method. */
    method:
      "Nous l'appelons Elo parce que l'idée et l'échelle sont les mêmes. Le calcul, en dessous, est une méthode plus récente appelée <link>Whole-History Rating</link>, créée par Rémi Coulom pour le jeu de go. C'est elle qui relit tous les combats. Les poids par type de victoire, la règle de la victoire nette et le plafond de trois ans sont de nous.",
    tested:
      "Nous avons choisi chacun d'eux en testant sur des combats que la méthode n'avait pas vus\u00a0: on règle sur 2012 à 2020, puis on vérifie à partir de 2021. Une règle ne reste que si elle ne dégrade pas les prédictions.",
  },
  /** What changed in the method. `day` is the date of the change, already written out. */
  changed: {
    title: 'Ce qui a changé',
    ceiling: (day: string) =>
      `<strong>${day}.</strong> Une absence ne rend plus un chiffre plus mobile que pendant trois ans au maximum. Avant, il n'y avait pas de plafond.`,
    finishes: (day: string) =>
      `<strong>${day}.</strong> Un finish a commencé à compter selon qui menait, et une victoire nette a commencé à garder le vainqueur devant.`,
  },
  /** `<link>` goes to the page each line talks about. */
  see: {
    title: "Voyez-le à l'œuvre",
    rankings: '<link>Les classements</link>, pound for pound et par catégorie',
    records: '<link>Les meilleurs chiffres et les plus grosses surprises</link>',
    compare: '<link>Comparez deux combattants</link> et voyez vers qui penche notre Elo',
    fights:
      'Chaque page de combat dit aussi ce que le résultat a fait à chaque chiffre, et pourquoi.',
  },
};
