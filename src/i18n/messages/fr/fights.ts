import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('fr');

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since: string | undefined) =>
      since
        ? `Les combats UFC depuis ${since}, round par round`
        : 'Les combats UFC, round par round',
    description: (since: string | undefined) =>
      `Résultats, cartes officielles des juges et notre juge IA pour chaque combat UFC${since ? ` depuis ${since}` : ''}. Trouvez le round qui a tout décidé.`,
  },
  title: (since: string) => `Tous les combats UFC depuis ${since}, round par round`,
  intro:
    'Voyez les cartes officielles des juges à côté de notre juge IA, et trouvez le round qui a décidé du combat.',
  empty: {
    title: 'Les analyses de combats arrivent',
    text: 'Les premières cartes seront bientôt ici.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner: number, decisions: number) =>
      `${number(sameWinner)} sur ${number(decisions)}`,
    text: 'décisions où notre juge IA a désigné le même vainqueur que les juges officiels.',
    /** `day` is the day of the latest event. */
    note: (day: string) =>
      `Événements UFC jusqu'au ${day}. Il avait déjà vu la plupart de ces cartes quand nous l'avons construit.`,
  },
  disagreements: {
    title: 'Là où il a vu un autre vainqueur',
    /** `<b>` wraps the result from the domain: "Strickland, split decision". */
    official: (result: string) => `Officiel\u00a0: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card: string | null) => `Notre juge IA\u00a0: <b>${card ?? ''}</b>`,
  },
  eventDay: (event: string, day: string) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: 'Parcourir les combats',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total: number, name: string | null) =>
      `${number(total)} ${total < 2 ? 'combat' : 'combats'}${name ? ` pour «\u00a0${name}\u00a0»` : ''}`,
    search: 'Trouver un combattant',
    submit: 'Rechercher',
    filter: 'Filtrer les combats',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: 'Tous les combats',
      decisions: 'Allés aux juges',
      finishes: 'Finishs',
      disagreed: "Juge IA pas d'accord",
    },
    /** `<link>` starts the search over. */
    none: (since: string) =>
      `Aucun combat UFC depuis ${since} ne correspond. Vérifiez l'orthographe, ou <link>recommencez</link>.`,
  },
  events: {
    title: (year: string) => `Événements ${year}`,
    earlier: 'Années précédentes',
  },
  year: {
    meta: {
      title: (year: string) => `Événements UFC en ${year}\u00a0: résultats et cartes des juges`,
      description: (events: number, year: string) =>
        `Les ${events} événements UFC, Contender Series et Road to UFC de ${year} que nous couvrons, avec les résultats, les cartes officielles des juges et notre juge IA.`,
    },
    /** The link back to `/fights`. */
    back: 'Tous les combats',
    title: (year: string) => `Événements en ${year}`,
    other: 'Autres années',
  },
  event: {
    meta: {
      title: (event: string) => `${event}\u00a0: les cartes des juges, round par round`,
      description: (fightCount: number, event: string, day: string) =>
        `${event} (${day})\u00a0: les ${fightCount} combats, avec les résultats, les cartes officielles des juges et notre juge IA.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day: string, place: string) =>
      `<link>Tous les combats</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland and Yan vs. O'Malley". */
    disagreed: (matchups: string) => `Notre juge IA a vu un autre vainqueur pour ${matchups}.`,
  },
};
