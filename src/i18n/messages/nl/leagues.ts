import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('nl');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'Wie is de beste buiten de UFC? Ranglijsten van PFL, KSW, Oktagon en Rizin',
    description:
      'Onze eigen ranglijsten voor de PFL, KSW, Oktagon en Rizin, divisie voor divisie, alleen op basis van resultaten.',
  },
  empty: { title: 'De ranglijsten komen eraan', text: 'De eerste lijsten staan hier binnenkort.' },
  /** The way back to the UFC rankings. */
  ufc: 'UFC-ranglijsten',
  title: 'Buiten de UFC',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day: string) =>
    `Wie is de beste in de PFL, KSW, Oktagon en Rizin? Dezelfde Elo als in onze UFC-ranglijsten, alleen op basis van resultaten. Gevechten tot en met ${day}.`,
  /** The label of the links to each promotion. */
  promotions: 'Organisaties',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent: number, fights: number, since: number) =>
    `Sinds ${since} won de vechter die volgens onze Elo de favoriet was ${percent}% van ${number(fights)} gevechten.`,
  /** The title of the list of leaders. */
  leaders: (name: string) => `Nr. 1 van elke ${name}-divisie`,
  seeAll: (name: string) => `Bekijk de ${name}-ranglijsten`,
  how: {
    title: 'Wie erop komt',
    who: 'Een vechter heeft twee gevechten in de organisatie nodig, het laatste in de afgelopen 18 maanden, en geen later gevecht elders waar wij van weten. Een divisie heeft vijf van zulke vechters nodig.',
    missing:
      'We testten de getallen op eerdere gevechten, met alleen wat er voor elk gevecht was gebeurd. Iemand die net is gestopt of van organisatie is gewisseld, kan nog op een lijst staan.',
    link: 'Hoe onze Elo werkt',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name: string) => `${name}-ranglijsten volgens Elo`,
    metaDescription: (name: string, divisions: number) =>
      `De besten van ${name} in ${divisions} divisies, volgens onze Elo: alleen op basis van resultaten, met de marge van elk getal.`,
    all: 'Alle organisaties',
    title: (name: string) => `${name}-ranglijsten`,
    intro: (name: string, day: string) =>
      `De top 10 van elke divisie volgens onze Elo. Die telt elk professioneel gevecht dat we kennen, niet alleen die in ${name}. Gevechten tot en met ${day}.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points: number) =>
      `Het getal onder elke Elo is de marge. Twee van de drie keer zou het echte niveau daarbinnen moeten liggen. Hier is dat meestal ongeveer ±${points}, dus buren op een lijst liggen vaak te dicht bij elkaar om een verschil te noemen.`,
    note: 'Het record telt alleen gevechten in deze organisatie. De pagina van iemand die in de UFC vocht toont de Elo na het laatste UFC-gevecht, dus dat getal kan anders zijn.',
  },
  table: {
    fighter: 'Vechter',
    elo: 'Onze Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record: string, day: string) => `${record} hier, laatste gevecht ${day}`,
  },
};
