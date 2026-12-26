import type { Messages } from '..';

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name) => `Kto walczy jak ${name}?`,
    description: (name, other) =>
      `Ze wszystkich, których porównaliśmy, najbliżej jest ${other} (punkt odniesienia: ${name}): czas w parterze, kontrola, uderzenia i obalenia obok siebie.`,
  },
  kicker: (name) => `Kto walczy jak ${name}?`,
  title: {
    star: (name) => `Najbliższa gwiazda: ${name}`,
    /** When nobody with an Elo of 2200 can be compared. */
    anyone: (name) => `Najbliżej jest ${name}`,
  },
  /** Two lines of a small block: this one, then "99.3%". */
  closerThan: 'Bliżej niż',
  /** `share` is written out ("99.3%"). */
  men: (other, name, share) =>
    `${other} walczy w sposób bliższy temu, jak walczy ${name}, niż ${share} porównanych przez nas mężczyzn.`,
  women: (other, name, share) =>
    `${other} walczy w sposób bliższy temu, jak walczy ${name}, niż ${share} porównanych przez nas kobiet.`,
  notQuality: 'Chodzi o to, jak walczą, a nie o to, jak są dobrzy.',
  percent: (share) => `${String(share).replace('.', ',')}%`,
  habits: {
    title: 'Siedem nawyków obok siebie',
    intro: 'Każda linia biegnie od najniższej wartości wśród wszystkich porównanych do najwyższej.',
    biggest: 'Największa różnica',
    /** Read aloud in place of the line. */
    both: (a, one, b, other) => `${a}: ${one}. ${b}: ${other}.`,
  },
  habit: {
    ground: 'Czas w parterze',
    control: 'Czas kontroli',
    taken: 'Przyjęte uderzenia',
    takedowns: 'Próby obaleń',
    submissions: 'Próby poddań',
    head: 'Udział uderzeń na głowę',
    landed: 'Celne uderzenia',
  },
  list: {
    stars: 'Kolejni najbliżsi',
    everyone: 'Najbliżsi ze wszystkich',
    /** The two lists. */
    label: 'Z kim porównywać',
    elo: (elo) => `Elo ${elo} lub więcej`,
    all: 'Wszyscy',
    none: 'Nie ma nikogo innego z tak wysokim Elo do porównania. Sprawdź listę ze wszystkimi.',
  },
  /** Under a name in the list: what sets that fighter apart the most. */
  more: {
    distance: 'Więcej czasu w dystansie',
    clinch: 'Więcej czasu w klinczu',
    ground: 'Więcej czasu w parterze',
    head: 'Więcej uderzeń trafia w głowę',
    body: 'Więcej uderzeń trafia w korpus',
    leg: 'Więcej uderzeń trafia w nogi',
    control: 'Więcej czasu z kontrolą',
    controlled: 'Więcej czasu pod kontrolą',
    landed: 'Więcej celnych uderzeń',
    taken: 'Więcej przyjętych uderzeń',
    takedowns: 'Więcej prób obaleń',
    submissions: 'Więcej prób poddań',
    knockdowns: 'Więcej nokdaunów',
  },
  less: {
    distance: 'Mniej czasu w dystansie',
    clinch: 'Mniej czasu w klinczu',
    ground: 'Mniej czasu w parterze',
    head: 'Mniej uderzeń trafia w głowę',
    body: 'Mniej uderzeń trafia w korpus',
    leg: 'Mniej uderzeń trafia w nogi',
    control: 'Mniej czasu z kontrolą',
    controlled: 'Mniej czasu pod kontrolą',
    landed: 'Mniej celnych uderzeń',
    taken: 'Mniej przyjętych uderzeń',
    takedowns: 'Mniej prób obaleń',
    submissions: 'Mniej prób poddań',
    knockdowns: 'Mniej nokdaunów',
  },
  about: {
    title: (name) => `A ${name}?`,
    text: (name, share) => `Bliżej niż ${share}. Tu ${name} różni się najbardziej:`,
  },
  note: 'Z rund walk z tego serwisu, w których zmierzono czas w pozycjach, dla wszystkich z co najmniej sześcioma walkami i 40 minutami. Uderzenia, obalenia i poddania są podane na 15 minut.',
};
