/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily = {
  meta: {
    title: 'Fighter of the day: guess the UFC fighter',
    description:
      'A new fighter to guess every day, in six tries. Each guess tells you what is right and which way to go.',
  },
  empty: 'The first fighter of the day comes after the first import.',
  /** Over the title. `day` is written out: "Dec 25, 2026". */
  kicker: (day: string) => `Fighter of the day · ${day}`,
  /** What a guess is compared by: labels of a small square, keep them short. */
  traits: {
    division: 'Division',
    country: 'Country',
    stance: 'Stance',
    born: 'Born',
    /** `promotion` is "UFC". */
    debut: (promotion: string) => `${promotion} debut`,
    best: 'Best Elo',
  },
  /** Under the answer. */
  facts: (wins: number, fights: number, promotion: string, best: number | null) =>
    `${wins} ${wins === 1 ? 'win' : 'wins'} in ${fights} ${promotion} ${fights === 1 ? 'fight' : 'fights'}.${best === null ? '' : ` Best Elo: ${best}.`}`,
  /** On the home page. */
  teaser: {
    title: "Who's the fighter?",
    text: 'One fighter a day, six guesses. The drawing gets sharper after each one.',
    action: 'Play today',
  },
};
