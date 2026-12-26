import { plural } from '@/core/format';
import type { Messages } from '..';

const points = (n: number) => `${n} ${plural('nl', n, { one: 'punt', other: 'punten' })}`;
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "in het lichtgewicht"; a list that isn't a weight class reads "in catchweight". */
const inDivision = (division: string) =>
  /gewicht/i.test(division) ? `in het ${lower(division)}` : `in ${lower(division)}`;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: 'UFC-tijdperken volgens Elo: wie heerste in elke divisie, jaar voor jaar',
    description:
      'De nr. 1 van onze Elo aan het eind van elk jaar, naast wie het laatste titelgevecht had gewonnen. Bekijk wie in elke UFC-divisie het langst bovenaan stond.',
  },
  kicker: 'Tijdperken · de nr. 1 van onze Elo, jaar voor jaar',
  title: 'Wie heerste in elke divisie?',
  legend: {
    no1: {
      term: 'Onze nr. 1',
      text: 'De hoogste Elo van de divisie aan het eind van het jaar, onder wie in de 18 maanden daarvoor vocht.',
    },
    era: {
      term: 'Een tijdperk',
      text: (years: number) =>
        `Dezelfde nr. 1 gedurende ${years} jaar op rij of langer. Limoen op de tijdlijn.`,
    },
    none: {
      term: 'Geen tijdperk',
      text: (years: number) =>
        `Jaren waarin de nr. 1 wisselde voordat iemand die plek ${years} jaar vasthield. Grijs op de tijdlijn.`,
    },
  },
  empty: 'De tijdperken verschijnen hier na de eerste update van de ratings.',
  men: 'Mannen',
  women: 'Vrouwen',
  /** Column headers of the list of divisions. */
  columns: { division: 'Divisie', now: 'Onze nr. 1 nu', longest: 'Langste tijdperk' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year: number) => `Laatste jaar met gevechten: ${year}`,
    fresh: (year: number) => `Nieuw in ${year}`,
    streak: (years: number, since: number) => `${years} jaar op rij, sinds ${since}`,
  },
  longest: (years: number, from: number, to: number) => `${years} jaar, ${from} tot ${to}`,
  noEra: {
    title: 'Nog geen tijdperk',
    text: (years: number) => `Niemand hield de plek ${years} jaar vast`,
  },
  note: 'Een tijdlijn begint in het eerste jaar waarin de divisie gevechten had in onze data. Kies een divisie om elk jaar te zien, de Elo van de nr. 1 en wie het laatste titelgevecht had gewonnen.',
  division: {
    /** `division` is the weight class: "Lightweight". */
    metaTitle: (division: string) =>
      `UFC-tijdperken ${inDivision(division)}: de nr. 1 van onze Elo, jaar voor jaar`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 years in a row, 2018 to 2020"). */
    metaDescription: (division: string, longest: { name: string; reign: string } | null) =>
      `Wie aan het eind van elk jaar de divisie ${inDivision(division)} aanvoerde, naast wie het laatste titelgevecht had gewonnen.${longest ? ` ${longest.name} stond het langst bovenaan: ${longest.reign}.` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division: string) => `<eras>Tijdperken</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: 'Divisie',
    title: (division: string) => `Wie heerste ${inDivision(division)}?`,
    /** The label of the list of eras, for screen readers. */
    eras: 'De tijdperken',
    /** The years of an era. Must stay short. */
    span: (from: number, to: number) => `${from} tot ${to}`,
    asNo1: (years: number) => `${years} jaar als onze nr. 1`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo: number, lead: number | null) =>
      `Beste Elo aan het eind van een jaar ${elo}${lead === null ? '' : ` · grootste voorsprong ${points(lead)}`}`,
    line: {
      title: 'Het hele verhaal op één lijn',
      text: 'Eén vakje per jaar. De bovenste rij is onze nr. 1. De onderste rij zegt of diezelfde vechter ook het laatste titelgevecht van de divisie had gewonnen.',
    },
    reigns: {
      title: 'Elke nr. 1, de nieuwste eerst',
      text: 'Eén regel per vechter in plaats van één per jaar. Open een regel om elk jaar te zien.',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed: number, compared: number) => `${agreed} van ${compared}`,
        text: 'jaren met een bekend titelgevecht waarin onze nr. 1 ook het laatste had gewonnen.',
      },
      lead: {
        figure: points,
        text: (first: string, second: string, year: number) =>
          `de grootste voorsprong op onze nr. 2: ${first} op ${second}, ${year}.`,
      },
      names: {
        figure: (fighters: number) =>
          `${fighters} ${plural('nl', fighters, { one: 'vechter', other: 'vechters' })}`,
        text: (year: number | undefined) =>
          `sloten sinds ${year ?? ''} een jaar af als onze nr. 1.`,
      },
    },
    notes: {
      no1: '<strong>Onze nr. 1.</strong> De hoogste Elo direct na het laatste gevecht van elke vechter, onder wie het laatste gevecht in deze divisie vocht en hooguit 18 maanden voor het eind van het jaar. Wie het meest recente titelgevecht van de divisie won, blijft erin, ook na een gevecht in een andere divisie.',
      /** `<link>` goes to the page that explains our Elo. */
      title:
        '<strong>Laatste titelgevecht.</strong> Wie het meest recente titelgevecht van de divisie won, interimtitels meegeteld. We houden niet bij welke gordels zijn opgegeven of afgenomen, dus die naam kan iemand zijn die al was vertrokken. <link>Hoe onze Elo werkt</link>',
    },
  },
};
