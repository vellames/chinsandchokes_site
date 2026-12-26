import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "in het lichtgewicht"; a list that isn't a weight class reads "in catchweight". */
const inDivision = (division: string) =>
  /gewicht/i.test(division) ? `in het ${lower(division)}` : `in ${lower(division)}`;

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup: string) => `${matchup}: de scorekaarten, ronde voor ronde`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline: string, dek: string, event: string, day: string) =>
      `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event: string, division: string, isTitle: boolean, day: string) =>
    `<event>${event}</event> · ${isTitle ? `Titelgevecht ${inDivision(division)}` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: 'Wie wint er als ze vandaag vechten?',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: 'In één strook',
    scorecards: 'Scorekaarten',
    elo: 'Elo-punten',
  },
  /** A chip and the title of its section. */
  roundByRound: 'Ronde voor ronde',
  /** A chip and the title of its section. */
  keepExploring: 'Verder kijken',
  strip: {
    title: 'Het gevecht in één strook',
    text: 'Elke balk helt naar de vechter aan wie ons AI-jurylid de ronde gaf. Hoe langer, hoe zekerder het was.',
  },
  scorecards: {
    title: 'De scorekaarten',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: 'De scorekaarten toen het eindigde',
  },
  wholeFight: 'Het hele gevecht',
  lesson: 'Waar je de volgende keer op kunt letten',
  stories: 'Artikelen met beide vechters',
  more: (event: string) => `Meer van ${event}`,
  fullCard: 'Bekijk de volledige card',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: 'Als ze vandaag vochten',
      note: 'Wie volgens onze Elo de favoriet is, en de cijfers naast elkaar.',
    },
    /** Under the name of each fighter. */
    fighter: 'Elo door de jaren, elk gevecht en statistieken.',
    ranking: {
      title: (division: string) => `Ranglijst ${inDivision(division)}`,
      note: (fighters: number) => `Alle ${fighters} vechters, volgens onze Elo.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division: string) => `Tijdperken ${inDivision(division)}`,
      note: 'Onze nr. 1 aan het eind van elk jaar, naast de titelgevechten.',
    },
    disagreed: {
      title: 'Meer beslissingen zoals deze',
      note: 'Elk gevecht waarin ons AI-jurylid een andere winnaar zag.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place: number) => `Nr. ${place} van de grootste verrassingen`,
      note: 'Bekijk de zeges die onze Elo het minst verwachtte.',
    },
  },
};
