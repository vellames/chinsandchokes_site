/** `/records`: the best numbers and the biggest upsets. */
export const records = {
  meta: {
    title: 'UFC records by Elo: best numbers and biggest upsets',
    description:
      'The highest Elo any UFC fighter ever reached, and the wins our Elo expected least.',
  },
  title: 'Records by Elo',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'The best numbers any UFC fighter ever reached, and the wins our Elo expected least. <link>How our Elo works</link>',
  empty: 'The records show up here after the first ratings update.',
  upsets: {
    title: 'The biggest upsets',
    text: 'The chance is the one our Elo gave the winner right before the fight. Both had fought at least three rated nights.',
    beat: (winner: string, loser: string) => `${winner} beat ${loser}`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
    percent: (value: number) => `${value}%`,
    /** Under the percentage. Must stay short. */
    chance: 'chance',
  },
  peaks: {
    title: 'The highest Elo ever reached',
    text: "Each fighter's best number right after a fight, using only what had happened by that night.",
    after: (event: string, day: string) => `After ${event}, ${day}`,
  },
  years: {
    title: 'The best Elo of each year',
    text: 'Among everyone who fought that year, the highest number after the last fight of the year.',
  },
};
