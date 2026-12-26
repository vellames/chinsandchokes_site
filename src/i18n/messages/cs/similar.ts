import type { Messages } from '..';

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name) => `Kdo bojuje jako ${name}?`,
    description: (name, other) =>
      `Kdo bojuje jako ${name}? Ze všech, které jsme porovnali, je stylem nejblíž ${other}: čas na zemi, kontrola, údery a takedowny vedle sebe.`,
  },
  kicker: (name) => `Kdo bojuje jako ${name}?`,
  title: {
    star: (name) => `Z hvězd je nejblíž ${name}`,
    /** When nobody with an Elo of 2200 can be compared. */
    anyone: (name) => `Nejblíž je ${name}`,
  },
  /** Two lines of a small block: this one, then "99.3%". */
  closerThan: 'Blíž než',
  /** `share` is written out ("99.3%"). */
  men: (other, name, share) =>
    `${other} má stylem k bojovníkovi ${name} blíž než ${share} mužů, které jsme porovnali.`,
  women: (other, name, share) =>
    `${other} má stylem k bojovnici ${name} blíž než ${share} žen, které jsme porovnali.`,
  notQuality: 'Jde o to, jak bojují, ne jak jsou dobří.',
  percent: (share) => `${String(share).replace('.', ',')}\u00a0%`,
  habits: {
    title: 'Sedm návyků vedle sebe',
    intro: 'Každá čára vede od nejnižší hodnoty ze všech porovnaných po nejvyšší.',
    biggest: 'Největší rozdíl',
    /** Read aloud in place of the line. */
    both: (a, one, b, other) => `${a}: ${one}. ${b}: ${other}.`,
  },
  habit: {
    ground: 'Čas na zemi',
    control: 'Čas v kontrole',
    taken: 'Inkasované údery',
    takedowns: 'Pokusy o takedown',
    submissions: 'Pokusy o submisi',
    head: 'Podíl úderů na hlavu',
    landed: 'Zasazené údery',
  },
  list: {
    stars: 'Další nejbližší',
    everyone: 'Nejbližší ze všech',
    /** The two lists. */
    label: 'S kým srovnávat',
    elo: (elo) => `Elo ${elo} a víc`,
    all: 'Všichni',
    none: 'Nikdo další s takhle vysokým Elo k porovnání není. Zkuste seznam se všemi.',
  },
  /** Under a name in the list: what sets that fighter apart the most. */
  more: {
    distance: 'Víc času v boji na dálku',
    clinch: 'Víc času v klinči',
    ground: 'Víc času na zemi',
    head: 'Větší podíl úderů na hlavu',
    body: 'Větší podíl úderů na tělo',
    leg: 'Větší podíl úderů na nohy',
    control: 'Víc času v kontrole',
    controlled: 'Víc času pod kontrolou',
    landed: 'Zasazuje víc úderů',
    taken: 'Inkasuje víc úderů',
    takedowns: 'Víc pokusů o takedown',
    submissions: 'Víc pokusů o submisi',
    knockdowns: 'Víc knockdownů',
  },
  less: {
    distance: 'Míň času v boji na dálku',
    clinch: 'Míň času v klinči',
    ground: 'Míň času na zemi',
    head: 'Menší podíl úderů na hlavu',
    body: 'Menší podíl úderů na tělo',
    leg: 'Menší podíl úderů na nohy',
    control: 'Míň času v kontrole',
    controlled: 'Míň času pod kontrolou',
    landed: 'Zasazuje míň úderů',
    taken: 'Inkasuje míň úderů',
    takedowns: 'Míň pokusů o takedown',
    submissions: 'Míň pokusů o submisi',
    knockdowns: 'Míň knockdownů',
  },
  about: {
    title: (name) => `A co ${name}?`,
    text: (name, share) => `Blíž než ${share}. Tady se ${name} liší nejvíc:`,
  },
  note: 'Z kol zápasů na tomto webu, u kterých byly měřeny pozice, pro všechny se šesti zápasy a 40 minutami nebo víc. Údery, takedowny a submise jsou na 15 minut.',
};
