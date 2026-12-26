import { plural } from '@/core/format';
import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** Swedish has one form for both: "1 poäng", "12 poäng". */
const points = (n: number) => `${n} poäng`;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: 'UFC:s eror enligt Elo: vem som styrde varje viktklass, år för år',
    description:
      'Ettan i vår Elo i slutet av varje år, bredvid den som hade vunnit den senaste titelmatchen. Se vem som låg kvar längst i toppen i varje viktklass i UFC.',
  },
  kicker: 'Eror · vår Elo-etta, år för år',
  title: 'Vem styrde varje viktklass?',
  legend: {
    no1: {
      term: 'Vår etta',
      text: 'Högsta Elo i viktklassen i slutet av året, bland dem som gick match under de 18 månaderna innan.',
    },
    era: {
      term: 'En era',
      text: (years) => `Samma etta ${years} år i rad eller mer. Lime på tidslinjen.`,
    },
    none: {
      term: 'Ingen era',
      text: (years) =>
        `År då förstaplatsen bytte ägare innan någon hade haft den i ${years}. Grått på tidslinjen.`,
    },
  },
  empty: 'Erorna dyker upp här efter den första uppdateringen av rankingen.',
  men: 'Herrar',
  women: 'Damer',
  /** Column headers of the list of divisions. */
  columns: { division: 'Viktklass', now: 'Vår etta nu', longest: 'Längsta eran' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year) => `Senaste året med matcher: ${year}`,
    fresh: (year) => `Ny ${year}`,
    streak: (years, since) => `${years} år i rad, sedan ${since}`,
  },
  longest: (years, from, to) => `${years} år, ${from} till ${to}`,
  noEra: {
    title: 'Ingen era än',
    text: (years) => `Ingen har haft förstaplatsen i ${years} år`,
  },
  note: 'En tidslinje börjar det första året viktklassen hade matcher i vår data. Välj en viktklass för att se varje år, ettans Elo och vem som hade vunnit den senaste titelmatchen.',
  division: {
    /** `division` is the weight class: "Lightweight". */
    metaTitle: (division) => `Eror i UFC:s ${lower(division)}: vår Elo-etta år för år`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 years in a row, 2018 to 2020"). */
    metaDescription: (division, longest) =>
      `Vem som ledde ${lower(division)} i slutet av varje år, bredvid den som hade vunnit den senaste titelmatchen.${longest ? ` ${longest.name} låg kvar längst i toppen: ${longest.reign}.` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division) => `<eras>Eror</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: 'Viktklass',
    title: (division) => `Vem styrde ${lower(division)}?`,
    /** The label of the list of eras, for screen readers. */
    eras: 'Erorna',
    /** The years of an era. Must stay short. */
    span: (from, to) => `${from} till ${to}`,
    asNo1: (years) => `${years} år som vår etta`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo, lead) =>
      `Bästa Elo vid årets slut ${elo}${lead === null ? '' : ` · största ledning ${points(lead)}`}`,
    line: {
      title: 'Hela historien på en rad',
      text: 'En ruta per år. Den övre raden är vår etta. Den nedre raden säger om samma fighter också hade vunnit viktklassens senaste titelmatch.',
    },
    reigns: {
      title: 'Alla ettor, senaste först',
      text: 'En rad per fighter i stället för en per år. Öppna en rad för att se varje år.',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed, compared) => `${agreed} av ${compared}`,
        text: 'år med en titelmatch i vår data där vår etta också hade vunnit den senaste.',
      },
      lead: {
        figure: points,
        text: (first, second, year) =>
          `den största ledningen över vår tvåa: ${first} före ${second}, ${year}.`,
      },
      names: {
        figure: (fighters) =>
          `${fighters} ${plural('sv', fighters, { one: 'fighter', other: 'fighters' })}`,
        text: (year) => `har avslutat ett år som vår etta sedan ${year ?? ''}.`,
      },
    },
    notes: {
      no1: '<strong>Vår etta.</strong> Högsta Elo direkt efter varje fighters senaste match, bland dem vars senaste match var i den här viktklassen och högst 18 månader före årets slut. Den som vann viktklassens senaste titelmatch stannar kvar i den, även efter en match i en annan viktklass.',
      /** `<link>` goes to the page that explains our Elo. */
      title:
        '<strong>Senaste titelmatchen.</strong> Den som vann viktklassens senaste titelmatch, interimtitlar inräknade. Vi följer inte bälten som lämnats vakanta eller fråntagits någon, så det namnet kan vara någon som redan hade gått vidare. <link>Så funkar vår Elo</link>',
    },
  },
};
