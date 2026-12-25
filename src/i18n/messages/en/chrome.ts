/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome = {
  tagline: 'From striking to grappling',
  description:
    'An Elo for every UFC fighter, an AI judge for every round, and the fight news that matters.',
  skipToContent: 'Skip to content',
  header: {
    sections: 'Sections',
    rankings: 'Rankings',
    fighters: 'Fighters',
    compare: 'Compare',
    aiJudge: 'AI judge',
    news: 'News',
    records: 'Records',
    eras: 'Eras',
    findFighter: 'Find a fighter',
  },
  footer: {
    theme: 'Theme',
    explore: 'Explore',
    follow: 'Follow',
    rss: 'RSS feed',
    links: {
      rankings: 'Elo rankings',
      leagues: 'PFL, KSW, Oktagon and Rizin rankings',
      elo: 'How our Elo works',
      countries: 'Rankings by country',
      teams: 'Rankings by team',
      records: 'Best numbers and biggest upsets',
      numbers: 'How fights end, and our Elo checked',
      eras: 'Who ruled each division',
      fighters: 'Every fighter',
      compare: 'Compare two fighters',
      fights: 'Fights, round by round',
      judge: 'How our AI judge works',
      judges: 'UFC judges by the numbers',
      closest: 'The closest fights ever judged',
      timeMachine: 'The ranking on any day',
      path: 'A path between two fighters',
      daily: 'Fighter of the day',
      news: 'News and breakdowns',
    },
    /** `<credits>` wraps the words that link to the image credits. */
    legal: (siteName: string) =>
      `© ${siteName}. Photos are credited on each page, and the fighter drawings in <credits>image credits</credits>. Fight data: UFCalendar. Not affiliated with the UFC: our Elo and AI judge are not official rankings or scorecards.`,
  },
  notFound: {
    title: 'Tapped out',
    text: "This page doesn't exist, or the story was taken down.",
    home: 'Back to the front page',
  },
};
