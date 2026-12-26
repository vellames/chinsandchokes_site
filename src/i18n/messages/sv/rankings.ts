import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'UFC-ranking enligt Elo: pound for pound och alla viktklasser',
    description:
      'Vem är egentligen bäst? Våra egna UFC-rankingar, uträknade från varje resultat sedan 1993: pound for pound och alla viktklasser.',
  },
  empty: { title: 'Rankingarna är på väg', text: 'De första listorna landar här snart.' },
  title: 'Rankingar',
  intro: 'Här röstar ingen. Våra siffror kommer bara från resultat: vem som slog vem, och hur.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day) => `Matcher till och med ${day}`,
  howEloWorks: 'Så funkar vår Elo',
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'På den här sidan',
  poundForPound: {
    title: 'Pound for pound',
    text: 'De bästa fightrarna oavsett vad de väger. Herrar och damer möts aldrig, så de har var sin lista.',
    /** The label of the two buttons that pick the list. */
    list: 'Lista',
    men: 'Herrar',
    women: 'Damer',
    /** `name` is the list: "Men's pound for pound". */
    seeAll: (fighters, name) => `Se alla ${fighters}: ${name}`,
  },
  divisions: {
    men: 'Herrarnas viktklasser',
    women: 'Damernas viktklasser',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top, day) =>
      `Topp ${top} i varje. Under varje namn står platsen i UFC:s egen ranking från ${day}, bara som referens.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'Fler rankingar',
    leagues: { title: 'Utanför UFC', note: 'De bästa i PFL, KSW, Oktagon och Rizin.' },
    countries: {
      title: 'Per land',
      note: 'Vilka som har de bästa fightrarna, i dag och genom historien.',
    },
    teams: { title: 'Per team', note: 'De bästa gymmen just nu, och vilka som tränar där.' },
    eras: {
      title: 'Vem som styrde varje viktklass',
      note: 'Vår etta i slutet av varje år, bredvid titelmatcherna.',
    },
    timeMachine: {
      title: 'Rankingen vilken dag som helst',
      note: 'Välj en dag sedan 1993 och se vem som låg i topp.',
    },
  },
  elo: {
    text: 'Vinn och siffran går upp. Slå någon stark och den går upp mer. Hur du vinner räknas också, och likaså hur länge du har varit borta.',
    link: 'Läs hela förklaringen',
  },
  list: {
    /** `name` is the list: "Lightweight", "Men's pound for pound". */
    metaTitle: (name) => `UFC-ranking i ${lower(name)} enligt Elo`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names, more) =>
      `Vår egen ranking, bara utifrån resultat: ${names.join(', ')} och ${more} till.`,
    all: 'Alla rankingar',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters, day) =>
      `${fighters} fighters, ordnade efter vår Elo. Matcher till och med ${day}. <link>Så funkar det</link>`,
    /** The label of the links to every other list. */
    lists: 'Rankingar',
    official: (day) =>
      `UFC:s ranking är den som UFC publicerade ${day}. Vi visar den som referens; den ändrar inte våra siffror.`,
  },
};
