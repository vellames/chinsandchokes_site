import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "UFC-ranglijst lichtgewicht"; a list that isn't a weight class keeps its capital. */
const listName = (name: string) => (/gewicht/i.test(name) ? lower(name) : name);

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'UFC-ranglijsten volgens Elo: pound for pound en elke divisie',
    description:
      'Wie is echt de beste? Onze eigen UFC-ranglijsten, berekend uit elk resultaat sinds 1993: pound for pound en alle divisies.',
  },
  empty: { title: 'De ranglijsten komen eraan', text: 'De eerste lijsten staan hier binnenkort.' },
  title: 'Ranglijsten',
  intro: 'Hier stemt niemand. Onze getallen komen alleen uit resultaten: wie van wie won, en hoe.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day: string) => `Gevechten tot en met ${day}`,
  howEloWorks: 'Hoe onze Elo werkt',
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'Op deze pagina',
  poundForPound: {
    title: 'Pound for pound',
    text: 'De beste vechters, wat ze ook wegen. Mannen en vrouwen treffen elkaar nooit, dus elk heeft een eigen lijst.',
    /** The label of the two buttons that pick the list. */
    list: 'Lijst',
    men: 'Mannen',
    women: 'Vrouwen',
    /** `name` is the list: "Men's pound for pound". */
    seeAll: (fighters: number, name: string) => `Bekijk alle ${fighters}: ${name}`,
  },
  divisions: {
    men: 'Divisies mannen',
    women: 'Divisies vrouwen',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top: number, day: string) =>
      `De top ${top} van elke divisie. Onder elke naam staat de plek op de eigen ranglijst van de UFC van ${day}, alleen ter vergelijking.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'Meer ranglijsten',
    leagues: { title: 'Buiten de UFC', note: 'De besten van de PFL, KSW, Oktagon en Rizin.' },
    countries: {
      title: 'Per land',
      note: 'Wie de beste vechters heeft, vandaag en in de geschiedenis.',
    },
    teams: { title: 'Per team', note: 'De beste gyms van dit moment, en wie er traint.' },
    eras: {
      title: 'Wie heerste in elke divisie',
      note: 'Onze nr. 1 aan het eind van elk jaar, naast de titelgevechten.',
    },
    timeMachine: {
      title: 'De ranglijst op elke dag',
      note: 'Kies een dag sinds 1993 en zie wie er bovenaan stond.',
    },
  },
  elo: {
    text: 'Win je, dan gaat het getal omhoog. Versla je iemand die sterk is, dan gaat het verder omhoog. Hoe je wint telt ook, net als hoe lang je weg bent geweest.',
    link: 'Lees de volledige uitleg',
  },
  list: {
    /** `name` is the list: "Lightweight", "Men's pound for pound". */
    metaTitle: (name: string) => `UFC-ranglijst ${listName(name)} volgens Elo`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names: readonly string[], more: number) =>
      `Onze eigen ranglijst, alleen op basis van resultaten: ${names.join(', ')} en nog ${more}.`,
    all: 'Alle ranglijsten',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters: number, day: string) =>
      `${fighters} vechters, gesorteerd op onze Elo. Gevechten tot en met ${day}. <link>Hoe het werkt</link>`,
    /** The label of the links to every other list. */
    lists: 'Ranglijsten',
    official: (day: string) =>
      `De UFC-ranglijst is de lijst die de UFC op ${day} publiceerde. We tonen haar ter vergelijking; ze verandert onze getallen niet.`,
  },
};
