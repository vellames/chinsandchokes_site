import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup) => `${matchup}: domarkorten, rond för rond`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline, dek, event, day) => `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event, division, isTitle, day) =>
    `<event>${event}</event> · ${isTitle ? `Titelmatch i ${lower(division)}` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: 'Vem vinner om de möts i dag?',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: 'På en rad',
    scorecards: 'Domarkort',
    elo: 'Elo-poäng',
  },
  /** A chip and the title of its section. */
  roundByRound: 'Rond för rond',
  /** A chip and the title of its section. */
  keepExploring: 'Utforska vidare',
  strip: {
    title: 'Matchen på en rad',
    text: 'Varje stapel lutar åt den fighter som vår AI-domare gav ronden till. Längre betyder att den var säkrare.',
  },
  scorecards: {
    title: 'Domarkorten',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: 'Domarkorten när matchen tog slut',
  },
  wholeFight: 'Hela matchen',
  lesson: 'Vad du ska titta efter nästa gång',
  stories: 'Artiklar om båda fightrarna',
  more: (event) => `Mer från ${event}`,
  fullCard: 'Se hela matchkortet',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: 'Om de möttes i dag',
      note: 'Vem vår Elo håller som favorit, och siffrorna sida vid sida.',
    },
    /** Under the name of each fighter. */
    fighter: 'Elo genom åren, alla matcher och statistik.',
    ranking: {
      title: (division) => `Rankingen i ${lower(division)}`,
      note: (fighters) => `Alla ${fighters} fighters, enligt vår Elo.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division) => `Erorna i ${lower(division)}`,
      note: 'Vår etta i slutet av varje år, bredvid titelmatcherna.',
    },
    disagreed: {
      title: 'Fler domslut som det här',
      note: 'Alla matcher där vår AI-domare hade en annan vinnare.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place) => `Nr\u00a0${place} bland de största skrällarna`,
      note: 'Se vinsterna som vår Elo väntade sig minst.',
    },
  },
};
