import type { Messages } from '..';

/** "Silvas", but "Jones": a genitive adds nothing after s, x or z. */
const of = (name: string) => (/[sxz]$/i.test(name) ? name : `${name}s`);

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name) => `Vem fightas som ${name}?`,
    description: (name, other) =>
      `${other} ligger närmast ${name} av alla vi jämförde: tid på marken, kontroll, slag och nedtagningar sida vid sida.`,
  },
  kicker: (name) => `Vem fightas som ${name}?`,
  title: {
    star: (name) => `${name} är den närmaste stjärnan`,
    /** When nobody with an Elo of 2200 can be compared. */
    anyone: (name) => `${name} ligger närmast`,
  },
  /** Two lines of a small block: this one, then "99.3%". */
  closerThan: 'Närmare än',
  /** `share` is written out ("99.3%"). */
  men: (other, name, share) =>
    `${of(other)} stil ligger närmare ${of(name)} än ${share} av herrarna vi jämförde.`,
  women: (other, name, share) =>
    `${of(other)} stil ligger närmare ${of(name)} än ${share} av damerna vi jämförde.`,
  notQuality: 'Det handlar om hur de fightas, inte om hur bra de är.',
  percent: (share) => `${String(share).replace('.', ',')}\u00a0%`,
  habits: {
    title: 'Sju vanor, sida vid sida',
    intro: 'Varje linje går från den lägsta av alla vi jämförde till den högsta.',
    biggest: 'Den största skillnaden',
    /** Read aloud in place of the line. */
    both: (a, one, b, other) => `${a}: ${one}. ${b}: ${other}.`,
  },
  habit: {
    ground: 'Tid på marken',
    control: 'Tid i kontroll',
    taken: 'Mottagna slag',
    takedowns: 'Nedtagningsförsök',
    submissions: 'Submissionsförsök',
    head: 'Andel slag mot huvudet',
    landed: 'Slag som träffat',
  },
  list: {
    stars: 'De näst närmaste',
    everyone: 'De närmaste av alla',
    /** The two lists. */
    label: 'Vilka att jämföra med',
    elo: (elo) => `Elo på ${elo} eller mer`,
    all: 'Alla',
    none: 'Ingen annan med så hög Elo att jämföra med. Testa listan med alla.',
  },
  /** Under a name in the list: what sets that fighter apart the most. */
  more: {
    distance: 'Mer tid på distans',
    clinch: 'Mer tid i clinch',
    ground: 'Mer tid på marken',
    head: 'Fler av slagen träffar huvudet',
    body: 'Fler av slagen träffar kroppen',
    leg: 'Fler av slagen träffar benen',
    control: 'Mer tid i kontroll',
    controlled: 'Mer tid kontrollerad',
    landed: 'Träffar med fler slag',
    taken: 'Tar emot fler slag',
    takedowns: 'Fler nedtagningsförsök',
    submissions: 'Fler submissionsförsök',
    knockdowns: 'Fler knockdowns',
  },
  less: {
    distance: 'Mindre tid på distans',
    clinch: 'Mindre tid i clinch',
    ground: 'Mindre tid på marken',
    head: 'Färre av slagen träffar huvudet',
    body: 'Färre av slagen träffar kroppen',
    leg: 'Färre av slagen träffar benen',
    control: 'Mindre tid i kontroll',
    controlled: 'Mindre tid kontrollerad',
    landed: 'Träffar med färre slag',
    taken: 'Tar emot färre slag',
    takedowns: 'Färre nedtagningsförsök',
    submissions: 'Färre submissionsförsök',
    knockdowns: 'Färre knockdowns',
  },
  about: {
    title: (name) => `Och ${name} då?`,
    text: (name, share) => `Närmare än ${share}. Här skiljer sig ${name} mest:`,
  },
  note: 'Från ronderna i matcher på den här sajten där positionerna tidtogs, för alla med sex matcher och 40 minuter eller mer. Slag, nedtagningar och submissions är per 15 minuter.',
};
