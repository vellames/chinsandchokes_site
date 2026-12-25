/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar = {
  meta: {
    title: (name: string) => `Who fights like ${name}?`,
    description: (name: string, other: string) =>
      `${other} is the closest to ${name}, out of everyone we compared: time on the ground, control, strikes and takedowns side by side.`,
  },
  kicker: (name: string) => `Who fights like ${name}?`,
  title: {
    star: (name: string) => `${name} is the closest star`,
    /** When nobody with an Elo of 2200 can be compared. */
    anyone: (name: string) => `${name} is the closest`,
  },
  /** Two lines of a small block: this one, then "99.3%". */
  closerThan: 'Closer than',
  /** `share` is written out ("99.3%"). */
  men: (other: string, name: string, share: string) =>
    `${other}'s style is closer to ${name}'s than ${share} of the men we compared.`,
  women: (other: string, name: string, share: string) =>
    `${other}'s style is closer to ${name}'s than ${share} of the women we compared.`,
  notQuality: "It's about how they fight, not how good they are.",
  percent: (share: number | string) => `${share}%`,
  habits: {
    title: 'Seven habits, side by side',
    intro: 'Each line goes from the lowest of everyone we compared to the highest.',
    biggest: 'The biggest difference',
    /** Read aloud in place of the line. */
    both: (a: string, one: string, b: string, other: string) => `${a}: ${one}. ${b}: ${other}.`,
  },
  habit: {
    ground: 'Time on the ground',
    control: 'Time in control',
    taken: 'Strikes taken',
    takedowns: 'Takedown tries',
    submissions: 'Submission tries',
    head: 'Share of strikes to the head',
    landed: 'Strikes landed',
  },
  list: {
    stars: 'The next closest',
    everyone: 'The closest of all',
    /** The two lists. */
    label: 'Who to compare with',
    elo: (elo: number) => `Elo of ${elo} or more`,
    all: 'Everyone',
    none: 'No one else with an Elo this high to compare. Try the list with everyone.',
  },
  /** Under a name in the list: what sets that fighter apart the most. */
  more: {
    distance: 'More time at distance',
    clinch: 'More time in the clinch',
    ground: 'More time on the ground',
    head: 'More of the strikes hit the head',
    body: 'More of the strikes hit the body',
    leg: 'More of the strikes hit the legs',
    control: 'More time in control',
    controlled: 'More time under control',
    landed: 'Lands more strikes',
    taken: 'Takes more strikes',
    takedowns: 'More takedown tries',
    submissions: 'More submission tries',
    knockdowns: 'More knockdowns',
  },
  less: {
    distance: 'Less time at distance',
    clinch: 'Less time in the clinch',
    ground: 'Less time on the ground',
    head: 'Fewer of the strikes hit the head',
    body: 'Fewer of the strikes hit the body',
    leg: 'Fewer of the strikes hit the legs',
    control: 'Less time in control',
    controlled: 'Less time under control',
    landed: 'Lands fewer strikes',
    taken: 'Takes fewer strikes',
    takedowns: 'Fewer takedown tries',
    submissions: 'Fewer submission tries',
    knockdowns: 'Fewer knockdowns',
  },
  about: {
    title: (name: string) => `What about ${name}?`,
    text: (name: string, share: string) =>
      `Closer than ${share}. This is where ${name} is the most different:`,
  },
  note: 'From the rounds of fights on this site whose positions were timed, for everyone with six fights and 40 minutes or more. Strikes, takedowns and submissions are per 15 minutes.',
};
