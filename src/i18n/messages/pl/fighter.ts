import { plural } from '@/core/format';
import type { Messages } from '..';

/** A division inside a sentence: "waga lekka", but "P4P mężczyzn" stays as it is. */
const lower = (text: string) =>
  /^[A-ZĆŁŚŹŻ][a-ząćęłńóśźż]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name) => `${name}: bilans, statystyki i wszystkie walki`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name, record, fights) =>
      `${name}${record ? `: bilans zawodowy ${record}` : ''}. ${fights} ${plural('pl', fights, { one: 'walka', few: 'walki', many: 'walk', other: 'walk' })} runda po rundzie, z oficjalnymi kartami punktowymi i naszym sędzią AI.`,
  },
  /** The main button. */
  compare: 'Porównaj z innym zawodnikiem',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'Elo na przestrzeni lat',
    numbers: 'Statystyki',
    teams: 'Kluby',
  },
  /** A chip and the title of its section. */
  everyFight: 'Wszystkie walki',
  /** A chip and the title of its section. */
  keepExploring: 'Zobacz więcej',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: 'Ile każdy wieczór był wart w naszym Elo. Otwórz „Dlaczego”, żeby zobaczyć, skąd wzięły się punkty. „Przed następną” to ruch liczby między walkami: gdy dawny rywal wygrywa, walka z nim liczy się bardziej, a gdy przegrywa, mniej.',
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      'Są tu też walki w innych organizacjach. Liczą się w naszym Elo z wagą 41% walki w UFC i widać je w „Przed następną” oraz w liczbie, z którą debiutant wchodzi do UFC.',
    older: (fights) => `Pokaż starsze walki (${fights})`,
    note: 'Punkty i Elo po walce biorą pod uwagę tylko to, co wydarzyło się do tamtego wieczoru. Liczą się też wyniki z tego samego wieczoru, więc raz na jakiś czas wygrana kosztuje kilka punktów. Walki uznane za nieodbyte (no contest) i dyskwalifikacje się nie liczą. Dawne turnieje miały po kilka walk jednego wieczoru: zmiana za cały wieczór jest przy ostatniej.',
  },
  stories: (name) => `Artykuły, w których pojawia się ${name}`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name, rival) => `${name} vs. ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival, rank) =>
        `Kto jest dziś faworytem według naszego Elo. ${rival} to nasz nr ${rank}.`,
    },
    ranking: {
      title: (division) => `Ranking: ${lower(division)}`,
      note: (fighters) => `Wszyscy zawodnicy (${fighters}), według naszego Elo.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division) => `Ery: ${lower(division)}`,
      note: 'Nasz nr 1 na koniec każdego roku, obok walk o pas.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place) => `Nr ${place} na liście najwyższych Elo w historii`,
      note: 'Zobacz najlepsze liczby i największe niespodzianki.',
    },
    disagreed: {
      title: 'Gdzie nasz sędzia AI miał inne zdanie',
      note: (decisions) =>
        `${decisions} ${plural('pl', decisions, { one: 'decyzja', few: 'decyzje', many: 'decyzji', other: 'decyzji' })} z innym zwycięzcą.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: 'Zawodnik mieszanych sztuk walki',
    height: (inches) => `${inches} in`,
  },
};
