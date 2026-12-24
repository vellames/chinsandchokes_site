/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge = {
  title: 'How our AI judge scores a round',
  dek: 'It reads the stats of a round and says who the judges would give it to. It learned that from 29,361 real scores.',
  metaDescription:
    "What our AI judge looks at, how we trained it, how often it agrees with the official UFC judges, and what it can't see.",
  /** `day` is a date, already written out. */
  updated: (day: string) => `Updated ${day}`,
  intro:
    'A judge at cageside watches a round and picks a winner. Our AI judge never sees the fight. It gets the numbers of the round, compares the two fighters, and answers one question: who would the judges give this to, and how sure can we be?',
  looks: {
    title: 'What it looks at',
    intro: 'For each fighter, in each round, it reads:',
    items: [
      'Strikes landed and missed, split by head, body and leg, and by distance, clinch and ground',
      'Knockdowns',
      'Takedowns landed and tried',
      'Submission attempts and reversals',
      'Control time: how long one fighter held the other down or against the fence',
    ],
    striking:
      'Striking matters most. When we hid strikes and knockdowns from it in a test, it agreed with the judges far less often, by almost 14 points out of 100. Hiding control time cost less than 2.',
    blind:
      "It doesn't know the names, the odds, the crowd or who won the round before. Swap the two fighters and the answer flips exactly.",
  },
  trained: {
    title: 'How we trained it',
    rounds:
      'We showed it 9,883 rounds from 3,129 UFC fights that went to the scorecards, from February 2013 to June 2026. Next to each round were the scores the official judges gave, 29,361 in all. It learned which numbers tend to win a round, and how much each one counts.',
    recent:
      "Recent rounds count more, because judging changes: a round loses half its weight every eight years. Inside, it's three models that score the round separately, and we use their average.",
    disagreed:
      "When the judges disagreed on a round, it learned that too. That's why it can say a round was close instead of just naming a winner.",
  },
  agrees: {
    title: 'How often it agrees with the judges',
    intro:
      'We tested it on fights it had never seen: 112 UFC decisions from July to December 2026. This is how often each one picked the same round winner as an official judge.',
    /** Who picked the round winner, each next to a percentage. */
    who: {
      judge: 'Another official judge',
      ai: 'Our AI judge',
      strikes: 'Giving the round to whoever landed more significant strikes',
    },
    percent: (share: number) => `${share}%`,
    close:
      "So it's close to how often two human judges agree with each other, but still below it. With 112 fights, the true number could be anywhere from about 80% to 86%.",
    /** `<link>` goes to the list of fights. */
    everyFight:
      'On <link>the page with every fight</link> the agreement looks higher. Most of those fights were in its training, so it had already seen the answers. The test above is the fair one.',
    /** `<link>` goes to the page of the official judges. */
    humans:
      'The humans have numbers too. See how often <link>each official judge</link> agrees with the other two, and with our AI judge.',
  },
  percentage: {
    title: 'What the percentage means',
    /** `<link>` goes to the page of that fight. */
    example:
      "Take <link>round 3 of Petr Yan vs. Merab Dvalishvili</link> at UFC 333. Dvalishvili landed 31 significant strikes to Yan's 24, but went 0 for 13 on takedowns. Our AI judge gave Dvalishvili the round and was only 57% sure. All three judges gave it to Yan, and that round decided the fight.",
    near: "A number near 50% means the stats don't settle it. That's where the judges split, and where it misses most. We checked this on 441 decisions with an earlier version that scores almost every round the same way. When all three judges agreed on a round, it matched them 91% of the time. When they split two to one, it sided with the two only 65% of the time.",
  },
  blind: {
    title: "What it can't see",
    /** `<link>` goes to the text of the Unified Rules. */
    damage:
      '<strong>Damage.</strong> The <link>Unified Rules</link> tell judges to look first at the impact of the striking and grappling. A jab and a punch that wobbles someone are both one strike in the stats.',
    when: '<strong>When it happened.</strong> It gets the totals of the round, not the order. A late flurry counts the same as an early one.',
    tenEight:
      "<strong>10-8 rounds.</strong> They're rare, and it's bad at them. In the same test with the earlier version, only about half of the 10-8s it called matched a judge's.",
    deserved:
      "<strong>Who deserved it.</strong> It learned from real judges, so it copies their mistakes too. When it disagrees with a scorecard, that isn't proof the judges got it wrong.",
  },
  scores: {
    title: 'Which fights it scores',
    text: "Only full five-minute rounds with complete stats, from UFC 28 in November 2000 on. That was the UFC's first event under the Unified Rules. If the referee took a point away, we take it off its card too. None of this is an official scorecard.",
  },
  tryIt: {
    title: 'Try it on the next close round',
    text: "Before the scores are read, ask what the stats would miss. Who got hurt? Who landed the shots that changed the round? If your answer isn't the fighter with more strikes, that's a round where our AI judge can get it wrong.",
  },
  /** `<data>` links to the data set and `<license>` to its license: keep both names as they are. */
  credits:
    'Training data: <data>nlbair/ufc-data</data> by N. Bair, <license>CC BY 4.0</license>, built from UFCStats and MMA Decisions.',
};
