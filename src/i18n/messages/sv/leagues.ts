import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('sv');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'Vem är bäst utanför UFC? Rankingar för PFL, KSW, Oktagon och Rizin',
    description:
      'Våra egna rankingar för PFL, KSW, Oktagon och Rizin, viktklass för viktklass, bara utifrån resultat.',
  },
  empty: { title: 'Rankingarna är på väg', text: 'De första listorna landar här snart.' },
  /** The way back to the UFC rankings. */
  ufc: 'UFC-rankingar',
  title: 'Utanför UFC',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day) =>
    `Vem är bäst i PFL, KSW, Oktagon och Rizin? Samma Elo som i våra UFC-rankingar, bara utifrån resultat. Matcher till och med ${day}.`,
  /** The label of the links to each promotion. */
  promotions: 'Organisationer',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent, fights, since) =>
    `Sedan ${since} har fightern som vår Elo höll som favorit vunnit ${percent}\u00a0% av ${number(fights)} matcher.`,
  /** The title of the list of leaders. */
  leaders: (name) => `Ettan i varje viktklass i ${name}`,
  seeAll: (name) => `Se rankingarna för ${name}`,
  how: {
    title: 'Vem som kommer med',
    who: 'En fighter behöver två matcher i organisationen, den senaste under de senaste 18 månaderna, och ingen senare match någon annanstans som vi känner till. En viktklass behöver fem sådana fighters.',
    missing:
      'Vi testade siffrorna på tidigare matcher och använde bara det som hade hänt före var och en. Någon som nyss har lagt av eller bytt organisation kan fortfarande stå på en lista.',
    link: 'Så funkar vår Elo',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name) => `Rankingar för ${name} enligt Elo`,
    metaDescription: (name, divisions) =>
      `De bästa i ${name} i ${divisions} viktklasser, enligt vår Elo: bara utifrån resultat, med marginalen för varje siffra.`,
    all: 'Alla organisationer',
    title: (name) => `Rankingar för ${name}`,
    intro: (name, day) =>
      `Topp 10 i varje viktklass enligt vår Elo. Den räknar alla proffsmatcher vi känner till, inte bara de i ${name}. Matcher till och med ${day}.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points) =>
      `Siffran under varje Elo är dess marginal. Två gånger av tre bör den verkliga nivån ligga inom den. Här är den oftast runt ±${points}, så grannar på en lista ligger ofta för nära varandra för att skilja åt.`,
    note: 'Facit räknar bara matcher i den här organisationen. Sidan för någon som har gått match i UFC visar Elo efter den senaste UFC-matchen, så den siffran kan vara en annan.',
  },
  table: {
    fighter: 'Fighter',
    elo: 'Vår Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record, day) => `${record} här, senaste matchen ${day}`,
  },
};
