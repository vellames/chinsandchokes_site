import type { Messages } from '..';

/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge: Messages['aiJudge'] = {
  title: 'Comment notre juge IA note un round',
  dek: "Il lit les stats d'un round et dit à qui les juges le donneraient. Il a appris ça sur 29\u00a0361 scores réels.",
  metaDescription:
    "Ce que regarde notre juge IA, comment nous l'avons entraîné, à quelle fréquence il est d'accord avec les juges officiels de l'UFC, et ce qu'il ne voit pas.",
  /** `day` is a date, already written out. */
  updated: (day: string) => `Mis à jour le ${day}`,
  intro:
    'Un juge au bord de la cage regarde un round et désigne un vainqueur. Notre juge IA, lui, ne voit jamais le combat. Il reçoit les chiffres du round, compare les deux combattants et répond à une seule question\u00a0: à qui les juges le donneraient-ils, et avec quelle certitude\u00a0?',
  looks: {
    title: "Ce qu'il regarde",
    intro: 'Pour chaque combattant, à chaque round, il lit\u00a0:',
    items: [
      'Les frappes touchées et manquées, réparties entre tête, corps et jambes, et entre distance, clinch et sol',
      'Les knockdowns',
      'Les takedowns réussis et tentés',
      'Les tentatives de soumission et les renversements',
      "Le temps de contrôle\u00a0: combien de temps l'un a maintenu l'autre au sol ou contre la cage",
    ],
    striking:
      "Ce sont les frappes qui comptent le plus. Quand on lui a caché les frappes et les knockdowns dans un test, il a été bien moins souvent d'accord avec les juges\u00a0: presque 14 points de moins sur 100. Lui cacher le temps de contrôle en a coûté moins de 2.",
    blind:
      "Il ne connaît ni les noms, ni les cotes, ni le public, ni le vainqueur du round d'avant. Inversez les deux combattants et la réponse s'inverse exactement.",
  },
  trained: {
    title: "Comment nous l'avons entraîné",
    rounds:
      "Nous lui avons montré 9\u00a0883 rounds de 3\u00a0129 combats UFC allés jusqu'aux cartes des juges, de février 2013 à juin 2026. À côté de chaque round, il y avait les scores des juges officiels, 29\u00a0361 au total. Il a appris quels chiffres font en général gagner un round, et combien pèse chacun.",
    recent:
      "Les rounds récents comptent plus, parce que la façon de juger évolue\u00a0: un round perd la moitié de son poids tous les huit ans. À l'intérieur, ce sont trois modèles qui notent le round chacun de leur côté, et nous prenons leur moyenne.",
    disagreed:
      "Quand les juges n'étaient pas d'accord sur un round, il l'a appris aussi. C'est pour ça qu'il peut dire qu'un round était serré, au lieu de simplement nommer un vainqueur.",
  },
  agrees: {
    title: "À quelle fréquence il est d'accord avec les juges",
    intro:
      "Nous l'avons testé sur des combats qu'il n'avait jamais vus\u00a0: 112 décisions UFC de juillet à décembre 2026. Voici à quelle fréquence chacun a désigné le même vainqueur de round qu'un juge officiel.",
    /** Who picked the round winner, each next to a percentage. */
    who: {
      judge: 'Un autre juge officiel',
      ai: 'Notre juge IA',
      strikes: 'Donner le round à qui a touché le plus de frappes significatives',
    },
    percent: (share: number) => `${share}\u00a0%`,
    close:
      "Il est donc proche de la fréquence à laquelle deux juges humains sont d'accord entre eux, mais encore en dessous. Avec 112 combats, le vrai chiffre peut se situer n'importe où entre environ 80\u00a0% et 86\u00a0%.",
    /** `<link>` goes to the list of fights. */
    everyFight:
      "Sur <link>la page de tous les combats</link>, l'accord paraît plus élevé. La plupart de ces combats faisaient partie de son entraînement\u00a0: il avait déjà vu les réponses. Le test ci-dessus est le seul équitable.",
    /** `<link>` goes to the page of the official judges. */
    humans:
      "Les humains ont leurs chiffres aussi. Regardez à quelle fréquence <link>chaque juge officiel</link> est d'accord avec les deux autres, et avec notre juge IA.",
  },
  percentage: {
    title: 'Ce que veut dire le pourcentage',
    /** `<link>` goes to the page of that fight. */
    example:
      "Prenez <link>le round 3 de Petr Yan vs Merab Dvalishvili</link> à l'UFC 333. Dvalishvili a touché 31 frappes significatives contre 24 pour Yan, mais a fini à 0 sur 13 aux takedowns. Notre juge IA a donné le round à Dvalishvili avec seulement 57\u00a0% de certitude. Les trois juges l'ont donné à Yan, et ce round a décidé du combat.",
    near: "Un chiffre proche de 50\u00a0% veut dire que les stats ne tranchent pas. C'est là que les juges se divisent, et là qu'il se trompe le plus. Nous l'avons vérifié sur 441 décisions avec une version précédente, qui note presque tous les rounds de la même façon. Quand les trois juges étaient d'accord sur un round, il disait comme eux 91\u00a0% du temps. Quand ils se partageaient à deux contre un, il ne suivait les deux que 65\u00a0% du temps.",
  },
  blind: {
    title: "Ce qu'il ne voit pas",
    /** `<link>` goes to the text of the Unified Rules. */
    damage:
      "<strong>Les dégâts.</strong> Les <link>Unified Rules</link> (les règles unifiées du MMA) demandent aux juges de regarder d'abord l'impact des frappes et du grappling. Un jab et un coup de poing qui fait vaciller l'adversaire valent chacun une frappe dans les stats.",
    when: "<strong>Le moment.</strong> Il reçoit les totaux du round, pas l'ordre. Une rafale en fin de round compte autant qu'une rafale au début.",
    tenEight:
      "<strong>Les rounds 10-8.</strong> Ils sont rares, et il s'y prend mal. Dans le même test avec la version précédente, seule la moitié environ des 10-8 qu'il a donnés correspondait à celui d'un juge.",
    deserved:
      "<strong>Qui le méritait.</strong> Il a appris avec de vrais juges\u00a0: il copie donc aussi leurs erreurs. Quand il n'est pas d'accord avec une carte, ça ne prouve pas que les juges se sont trompés.",
  },
  scores: {
    title: 'Quels combats il note',
    text: "Uniquement les rounds complets de cinq minutes avec des stats complètes, à partir de l'UFC 28, en novembre 2000. C'était le premier événement de l'UFC sous les Unified Rules. Si l'arbitre a retiré un point, nous le retirons aussi de sa carte. Rien de tout cela n'est une carte officielle.",
  },
  tryIt: {
    title: 'Essayez au prochain round serré',
    text: "Avant la lecture des scores, demandez-vous ce que les stats ne verraient pas. Qui a été en difficulté\u00a0? Qui a placé les coups qui ont changé le round\u00a0? Si votre réponse n'est pas le combattant qui a le plus de frappes, c'est un round où notre juge IA peut se tromper.",
  },
  /** `<data>` links to the data set and `<license>` to its license: keep both names as they are. */
  credits:
    "Données d'entraînement\u00a0: <data>nlbair/ufc-data</data> par N. Bair, <license>CC BY 4.0</license>, constituées à partir de UFCStats et MMA Decisions.",
};
