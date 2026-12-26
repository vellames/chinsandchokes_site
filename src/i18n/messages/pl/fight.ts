import type { Messages } from '..';

/** A division inside a sentence: "waga lekka", but "P4P mężczyzn" stays as it is. */
const lower = (text: string) =>
  /^[A-ZĆŁŚŹŻ][a-ząćęłńóśźż]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup) => `${matchup}: karty punktowe, runda po rundzie`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline, dek, event, day) => `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event, division, isTitle, day) =>
    `<event>${event}</event> · ${isTitle ? `${division}, walka o pas` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: 'Kto wygrywa, jeśli zawalczą dziś?',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: 'Na jednym pasku',
    scorecards: 'Karty punktowe',
    elo: 'Punkty Elo',
  },
  /** A chip and the title of its section. */
  roundByRound: 'Runda po rundzie',
  /** A chip and the title of its section. */
  keepExploring: 'Zobacz więcej',
  strip: {
    title: 'Walka na jednym pasku',
    text: 'Każdy słupek przechyla się w stronę zawodnika, któremu nasz sędzia AI dał rundę. Im dłuższy, tym większa była jego pewność.',
  },
  scorecards: {
    title: 'Karty punktowe',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: 'Karty punktowe w chwili zakończenia',
  },
  wholeFight: 'Cała walka',
  lesson: 'Na co patrzeć następnym razem',
  stories: 'Artykuły o obu zawodnikach',
  more: (event) => `Więcej z gali ${event}`,
  fullCard: 'Zobacz całą kartę walk',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: 'Gdyby zawalczyli dziś',
      note: 'Kto jest faworytem według naszego Elo i liczby obok siebie.',
    },
    /** Under the name of each fighter. */
    fighter: 'Elo na przestrzeni lat, wszystkie walki i statystyki.',
    ranking: {
      title: (division) => `Ranking: ${lower(division)}`,
      note: (fighters) => `Wszyscy zawodnicy (${fighters}), według naszego Elo.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division) => `Ery: ${lower(division)}`,
      note: 'Nasz nr 1 na koniec każdego roku, obok walk o pas.',
    },
    disagreed: {
      title: 'Więcej takich decyzji',
      note: 'Wszystkie walki, w których nasz sędzia AI widział innego zwycięzcę.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place) => `Nr ${place} wśród największych niespodzianek`,
      note: 'Zobacz wygrane, których nasze Elo spodziewało się najmniej.',
    },
  },
};
