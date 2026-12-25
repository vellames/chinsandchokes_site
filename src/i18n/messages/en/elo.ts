/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo = {
  title: 'How our Elo works',
  dek: 'One number per fighter, built only from results: who beat whom, and how. Here is what moves it, with real fights.',
  metaDescription:
    'How we rate every UFC fighter: what a win is worth, why an upset counts more, what time away does and what the number misses, with real UFC fights as examples.',
  /** `day` is a date, already written out. */
  updated: (day: string) => `Updated ${day}`,
  short: {
    title: 'The short version',
    what: 'Elo is a rating system from chess. Every fighter has a number. Win and it goes up, lose and it goes down. Beat someone strong and it goes up a lot. Beat someone you were supposed to beat and it barely moves.',
    start:
      'A career that starts in the UFC starts at 1500. One that starts anywhere else starts at about 1200 and has to earn its way up. Nobody votes, and no fighter gets a bonus for a belt, a name or a highlight. The number only knows who fought whom, who won, and how.',
    points: [
      'An upset moves the number more than a win everyone expected.',
      'A finish by the fighter who was winning counts more than a close decision.',
      'Win clearly and you stay ahead of the fighter you beat.',
      'Old fights are read again every time a new one comes in.',
      'Time away makes a number easier to move, up to a point.',
    ],
    rest: 'The rest of this page takes those one at a time.',
  },
  gap: {
    title: 'What a gap in points means',
    intro:
      'The number alone says little. What matters is the gap between two fighters: the bigger it is, the more often the higher one should win.',
    /** The label of the table, for screen readers. */
    table: 'Chance of winning by gap in Elo',
    /** Column headers. */
    columns: { gap: 'Gap', chance: 'Chance for the higher fighter' },
    points: (gap: number) => `${gap} points`,
    percent: (value: number) => `${value}%`,
    coinFlip:
      "So 50 points apart is close to a coin flip. Don't read much into who is No. 3 and who is No. 4 when their numbers almost touch.",
    chess:
      'In chess, 400 points mean the favorite wins ten games for every loss. In MMA, favorites that big win far less often: one punch ends a fight. We measured it on UFC fights from 2012 to 2020, and it takes 725 points here to get ten wins per loss. That held on the fights since.',
    /** `<link>` goes to the page that checks our Elo against the results. */
    favors:
      "It says who our Elo favors, not who will win, and it's no betting advice. <link>How often our Elo gets it right</link> is checked in the open, year by year.",
  },
  surprise: {
    title: 'A surprise moves the number more',
    text: 'Before each fight, the two numbers already say who should win. The result is compared with that. A favorite who wins did what was expected and gains little. An underdog who wins proved the numbers wrong, and they move a lot.',
    serra: {
      title: 'Matt Serra vs. Georges St-Pierre',
      result: 'Serra by knockout, round 1',
      text: 'Our Elo gave Serra a 16% chance. He stopped the champion in the first round, and one night was worth 315 points.',
    },
    jones: {
      title: 'Jon Jones vs. Dominick Reyes',
      result: 'Jones by unanimous decision',
      text: 'Jones was almost 500 points ahead and won a close decision. A title defense, and it was worth 12 points.',
    },
  },
  how: {
    title: 'How you win matters',
    intro:
      'Not every win says the same thing about a fighter. So each result has a weight. Here is how much each kind counts, out of 100.',
    /** The kinds of result, each next to how much it counts. */
    weights: {
      clearFinish: 'Finish by the fighter who was clearly winning',
      typicalFinish: 'A typical finish',
      evenFinish: 'Finish in an even fight',
      comebackFinish: 'Comeback finish, when the winner was clearly behind',
      wideDecision: 'Decision, every round on every card (30-27)',
      closeDecision: 'Decision, one round apart on every card (29-28)',
      splitDecision: 'Split decision',
      draw: 'Draw',
    },
    decisions:
      "<strong>Decisions.</strong> We read the three scorecards. The wider the judges had it, the more the win counts. In a split decision the judges themselves disagreed, so it barely moves the number. A no contest doesn't count at all.",
    /** `<link>` goes to the page that explains our AI judge. */
    finishes:
      '<strong>Finishes.</strong> A knockout or a submission counts by who was winning until then. To know that, a model trained on real scorecards reads the stats of each round, the same idea as <link>our AI judge</link>. The finishing blow itself is left out: what we ask is who was ahead before it landed.',
    comeback:
      'Why count a comeback less? A fighter who was losing every round and found one shot showed less than a fighter who dominated and then finished. It also predicts better: when we tested it on later fights, counting finishes this way made the chances our Elo gives more accurate.',
    same: 'The same two fighters, eight months apart, show the difference.',
    first: {
      title: 'Islam Makhachev vs. Alexander Volkanovski',
      result: 'Makhachev by unanimous decision',
      text: 'A close decision: two judges had it 48-47. It counted 27 out of 100.',
    },
    second: {
      title: 'Islam Makhachev vs. Alexander Volkanovski 2',
      result: 'Makhachev by knockout, round 1',
      text: 'A first-round knockout counted 89 out of 100. The two numbers were almost even before both fights, and this win was worth almost twice the first one.',
    },
    silva: {
      title: 'Anderson Silva vs. Chael Sonnen',
      result: 'Silva by submission, round 5',
      text: 'Sonnen was winning every round, then got caught in a submission in the fifth. It counted 2 out of 100. Silva kept the belt and gained 1 point.',
    },
  },
  clear: {
    title: 'A clear win keeps you ahead',
    rule: "A ranking that puts a fighter under someone they just beat clearly looks wrong. So a clear win comes with a rule: the winner's number has to stay above the loser's.",
    means: "Clear means a unanimous decision, or a finish when you weren't behind.",
    ends: 'The rule ends when one of these happens:',
    endings: [
      'the winner loses a fight',
      'the two fight again',
      'one of them changes division',
      'two years pass',
    ],
    others:
      "A split decision, a majority decision and a comeback finish don't trigger it. They still count, by their normal weight.",
    yan: {
      title: 'Petr Yan vs. Merab Dvalishvili 3',
      result: 'Yan by unanimous decision',
      text: 'The cards were close, so the win counted only 16 out of 100. But all three judges had Yan, and that makes it clear. Yan went in 53 points behind Dvalishvili and came out 8 ahead.',
    },
  },
  old: {
    title: 'Old fights keep teaching us',
    again:
      'Classic Elo updates after a fight and never looks back. Ours does look back. Every time new results come in, we rate every fight again, all together.',
    between:
      "That's why a number can move between fights. If the fighter you beat goes on a run, your win was better than it looked, and your number goes up while you sit at home.",
    khabib: {
      title: 'Khabib Nurmagomedov, two years without a fight',
      result: 'April 2014 to April 2016',
      text: "Khabib beat Rafael dos Anjos in April 2014 and didn't fight for two years. In that time dos Anjos won five in a row and took the lightweight title. Each of those wins made Khabib's look better.",
    },
    thatNight:
      "On a fight's page, the Elo before and after is the number as it stood that night, using only the fights up to then. It never borrows from the future.",
  },
  away: {
    title: 'Time away',
    text: 'People change. A fighter who comes back after a long layoff may be better, worse or just older. So the longer the gap between two fights, the less the old number holds the new one, and the more the comeback fight can move it.',
    ceiling:
      'That stops at three years. A fighter who was gone for nine is treated like one who was gone for three.',
  },
  outside: {
    title: 'Fights outside the UFC count too',
    text: 'Few careers start in the UFC. So we also count professional fights in other promotions, from the big leagues to small local shows. The same win counts 41% as much there as it does in the UFC. We tried weights from zero to the same as the UFC, and that one predicted UFC fights best.',
    arrive:
      'A newcomer brings that career along. Beat good fighters elsewhere and you walk into the UFC with a high number. It made the biggest difference in fights with a newcomer: since 2021, the fighter our Elo favored won 63% of those, up from 56% without those careers.',
    gaethje: {
      title: 'Justin Gaethje vs. Michael Johnson',
      result: 'Gaethje by knockout, round 2',
      text: 'This was the UFC debut of Justin Gaethje, after 17 wins in 17 fights elsewhere. That was worth a number close to 2000 before the first punch.',
    },
  },
  ranked: {
    title: 'Who gets ranked',
    intro: 'Every fighter has a number. To be in a ranking, a fighter needs:',
    needs: [
      'three UFC fights',
      'a fight in the last 18 months',
      'not to have retired or left the UFC',
    ],
    division:
      'A fighter is ranked in the division of their last fight. Pound for pound is just the highest numbers across all divisions, men and women in separate lists.',
    active:
      "An active fighter shows today's number. Anyone else shows the number after their last UFC fight.",
    only: "Only UFC fighters are in the rankings, but their fights in other promotions count in the number. This is our own ranking, not the UFC's. We show the UFC's ranking next to ours only so you can compare. It never feeds our numbers.",
  },
  blind: {
    title: "What it can't see",
    items: [
      '<strong>Fights outside the UFC, up close.</strong> We know who won and how, but not who was ahead or what the cards said. And for an opponent who never reached the UFC, we may be missing part of the career.',
      "<strong>Anything that isn't a result.</strong> Injuries, age, a bad weight cut, a fight taken on a week's notice: the number doesn't know.",
      "<strong>Styles.</strong> It has one number per fighter. It can't say a wrestler is a bad matchup for a certain striker.",
      "<strong>A new division.</strong> The number moves with the fighter. It doesn't know what 15 more pounds will do.",
      '<strong>Fighters with few fights.</strong> After two or three fights a number is a rough guess. It gets steadier with every fight.',
    ],
  },
  chess: {
    title: "Why it isn't quite the Elo of chess",
    /** `<link>` goes to the paper of the method. */
    method:
      "We call it Elo because the idea and the scale are the same. The math under it is a newer method called <link>Whole-History Rating</link>, made by Rémi Coulom for the game of Go. It's the part that reads all the fights again. The weights by kind of win, the clear-win rule and the three-year ceiling are ours.",
    tested:
      "We chose each of them by testing on fights the method hadn't seen: tune on 2012 to 2020, then check on 2021 on. A rule only stays if it doesn't make the predictions worse.",
  },
  /** What changed in the method. `day` is the date of the change, already written out. */
  changed: {
    title: 'What changed',
    outside: (day: string) =>
      `<strong>${day}.</strong> A fighter's career outside the UFC started to count, at 41% of the weight. Before, every newcomer started at 1500.`,
    ceiling: (day: string) =>
      `<strong>${day}.</strong> Time away now loosens a number for three years at most. Before, there was no ceiling.`,
    finishes: (day: string) =>
      `<strong>${day}.</strong> A finish started to count by who was winning, and a clear win started to keep the winner ahead.`,
  },
  /** `<link>` goes to the page each line talks about. */
  see: {
    title: 'See it at work',
    rankings: '<link>The rankings</link>, pound for pound and by division',
    records: '<link>The best numbers and the biggest upsets</link>',
    compare: '<link>Compare two fighters</link> and see who our Elo favors',
    fights: 'Every fight page also says what the result did to each number, and why.',
  },
};
