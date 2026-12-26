import type { Messages } from '..';

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup) => `${matchup}: die Punktzettel, Runde für Runde`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline, dek, event, day) => `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event, division, isTitle, day) =>
    `<event>${event}</event> · ${isTitle ? `Titelkampf im ${division}` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: 'Wer gewinnt, wenn sie heute kämpfen?',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: 'Auf einen Blick',
    scorecards: 'Punktzettel',
    elo: 'Elo-Punkte',
  },
  /** A chip and the title of its section. */
  roundByRound: 'Runde für Runde',
  /** A chip and the title of its section. */
  keepExploring: 'Weiterstöbern',
  strip: {
    title: 'Der Kampf auf einen Blick',
    text: 'Jeder Balken neigt sich zu dem Kämpfer, dem unser KI-Punktrichter die Runde gegeben hat. Je länger, desto sicherer war er sich.',
  },
  scorecards: {
    title: 'Die Punktzettel',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: 'Die Punktzettel beim Kampfende',
  },
  wholeFight: 'Der ganze Kampf',
  lesson: 'Worauf du beim nächsten Mal achten kannst',
  stories: 'Artikel mit beiden Kämpfern',
  more: (event) => `Mehr von ${event}`,
  fullCard: 'Die ganze Fight Card ansehen',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: 'Wenn sie heute kämpfen würden',
      note: 'Wen unser Elo vorn sieht, und die Zahlen nebeneinander.',
    },
    /** Under the name of each fighter. */
    fighter: 'Elo über die Jahre, alle Kämpfe und Statistiken.',
    ranking: {
      title: (division) => `Rangliste: ${division}`,
      note: (fighters) => `Alle ${fighters} Kämpfer, nach unserem Elo.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division) => `Ären: ${division}`,
      note: 'Unsere Nr.\u00a01 am Ende jedes Jahres, neben den Titelkämpfen.',
    },
    disagreed: {
      title: 'Mehr Punktentscheidungen wie diese',
      note: 'Alle Kämpfe, bei denen unser KI-Punktrichter einen anderen Sieger hatte.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place) => `Nr.\u00a0${place} der größten Überraschungen`,
      note: 'Sieh dir die Siege an, mit denen unser Elo am wenigsten gerechnet hat.',
    },
  },
};
