import type { Messages } from '..';

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name: string) => `Wie vecht zoals ${name}?`,
    description: (name: string, other: string) =>
      `${other} komt het dichtst bij ${name}, van iedereen die we vergeleken: tijd op de grond, controle, treffers en takedowns naast elkaar.`,
  },
  kicker: (name: string) => `Wie vecht zoals ${name}?`,
  title: {
    star: (name: string) => `${name} is de ster die het dichtst in de buurt komt`,
    /** When nobody with an Elo of 2200 can be compared. */
    anyone: (name: string) => `${name} komt het dichtst in de buurt`,
  },
  /** Two lines of a small block: this one, then "99.3%". */
  closerThan: 'Dichterbij dan',
  /** `share` is written out ("99.3%"). */
  men: (other: string, name: string, share: string) =>
    `De stijl van ${other} ligt dichter bij die van ${name} dan die van ${share} van de mannen die we vergeleken.`,
  women: (other: string, name: string, share: string) =>
    `De stijl van ${other} ligt dichter bij die van ${name} dan die van ${share} van de vrouwen die we vergeleken.`,
  notQuality: 'Het gaat om hoe ze vechten, niet om hoe goed ze zijn.',
  percent: (share: number | string) => `${share}%`,
  habits: {
    title: 'Zeven gewoontes, naast elkaar',
    intro: 'Elke lijn loopt van de laagste van iedereen die we vergeleken tot de hoogste.',
    biggest: 'Het grootste verschil',
    /** Read aloud in place of the line. */
    both: (a: string, one: string, b: string, other: string) => `${a}: ${one}. ${b}: ${other}.`,
  },
  habit: {
    ground: 'Tijd op de grond',
    control: 'Controletijd',
    taken: 'Geïncasseerde treffers',
    takedowns: 'Takedownpogingen',
    submissions: 'Submissionpogingen',
    head: 'Aandeel treffers op het hoofd',
    landed: 'Geplaatste treffers',
  },
  list: {
    stars: 'De volgende die het dichtst in de buurt komen',
    everyone: 'Wie van iedereen het dichtst in de buurt komt',
    /** The two lists. */
    label: 'Met wie vergelijken',
    elo: (elo: number) => `Elo van ${elo} of meer`,
    all: 'Iedereen',
    none: 'Niemand anders met zo’n hoge Elo om mee te vergelijken. Probeer de lijst met iedereen.',
  },
  /** Under a name in the list: what sets that fighter apart the most. */
  more: {
    distance: 'Meer tijd op afstand',
    clinch: 'Meer tijd in de clinch',
    ground: 'Meer tijd op de grond',
    head: 'Groter aandeel treffers op het hoofd',
    body: 'Groter aandeel treffers op het lichaam',
    leg: 'Groter aandeel treffers op de benen',
    control: 'Meer controletijd',
    controlled: 'Wordt langer gecontroleerd',
    landed: 'Plaatst meer treffers',
    taken: 'Incasseert meer treffers',
    takedowns: 'Meer takedownpogingen',
    submissions: 'Meer submissionpogingen',
    knockdowns: 'Meer knockdowns',
  },
  less: {
    distance: 'Minder tijd op afstand',
    clinch: 'Minder tijd in de clinch',
    ground: 'Minder tijd op de grond',
    head: 'Kleiner aandeel treffers op het hoofd',
    body: 'Kleiner aandeel treffers op het lichaam',
    leg: 'Kleiner aandeel treffers op de benen',
    control: 'Minder controletijd',
    controlled: 'Wordt korter gecontroleerd',
    landed: 'Plaatst minder treffers',
    taken: 'Incasseert minder treffers',
    takedowns: 'Minder takedownpogingen',
    submissions: 'Minder submissionpogingen',
    knockdowns: 'Minder knockdowns',
  },
  about: {
    title: (name: string) => `En ${name}?`,
    text: (name: string, share: string) =>
      `Dichterbij dan ${share}. Hier wijkt ${name} het meest af:`,
  },
  note: 'Uit de rondes van gevechten op deze site waarvan de posities zijn geklokt, voor iedereen met zes gevechten en 40 minuten of meer. Treffers, takedowns en submissions zijn per 15 minuten.',
};
