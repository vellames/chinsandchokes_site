import { plural } from '@/core/format';
import type { Messages } from '..';

const points = (n: number) => `${n} ${plural('de', n, { one: 'Punkt', other: 'Punkte' })}`;
const years = (n: number) => `${n} ${plural('de', n, { one: 'Jahr', other: 'Jahre' })}`;
/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: 'UFC-Ären nach Elo: wer welche Gewichtsklasse beherrscht hat, Jahr für Jahr',
    description:
      'Die Nr.\u00a01 unseres Elo am Ende jedes Jahres, daneben der Sieger des letzten Titelkampfs. Sieh nach, wer in welcher UFC-Gewichtsklasse am längsten oben stand.',
  },
  kicker: 'Ären · die Nr.\u00a01 unseres Elo, Jahr für Jahr',
  title: 'Wer hat welche Gewichtsklasse beherrscht?',
  legend: {
    no1: {
      term: 'Unsere Nr.\u00a01',
      text: 'Das höchste Elo der Gewichtsklasse am Jahresende, unter allen, die in den 18 Monaten davor gekämpft haben.',
    },
    era: {
      term: 'Eine Ära',
      text: (span) =>
        `Dieselbe Nr.\u00a01 für ${years(span)} in Folge oder länger. Limettengrün auf der Zeitleiste.`,
    },
    none: {
      term: 'Keine Ära',
      text: (span) =>
        `Jahre, in denen die Nr.\u00a01 wechselte, bevor jemand sie ${years(span)} lang hielt. Grau auf der Zeitleiste.`,
    },
  },
  empty: 'Die Ären erscheinen hier nach der ersten Aktualisierung der Wertungen.',
  men: 'Männer',
  women: 'Frauen',
  /** Column headers of the list of divisions. */
  columns: { division: 'Gewichtsklasse', now: 'Unsere Nr.\u00a01 heute', longest: 'Längste Ära' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year) => `Letztes Jahr mit Kämpfen: ${year}`,
    fresh: (year) => `Neu seit ${year}`,
    streak: (span, since) => `${years(span)} in Folge, seit ${since}`,
  },
  longest: (span, from, to) => `${years(span)}, ${from} bis ${to}`,
  noEra: {
    title: 'Noch keine Ära',
    text: (span) => `Niemand hat sie ${years(span)} lang gehalten`,
  },
  note: 'Eine Zeitleiste beginnt im ersten Jahr, in dem die Gewichtsklasse Kämpfe in unseren Daten hat. Wähl eine Gewichtsklasse, um jedes Jahr, das Elo der Nr.\u00a01 und den Sieger des letzten Titelkampfs zu sehen.',
  division: {
    /** `division` is the weight class: "Lightweight". */
    metaTitle: (division) => `UFC-Ären im ${division}: die Nr.\u00a01 unseres Elo, Jahr für Jahr`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 years in a row, 2018 to 2020"). */
    metaDescription: (division, longest) =>
      `Wer am Ende jedes Jahres im ${division} vorn lag, daneben der Sieger des letzten Titelkampfs.${longest ? ` Am längsten oben: ${longest.name}, ${longest.reign}.` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division) => `<eras>Ären</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: 'Gewichtsklasse',
    title: (division) => `Wer hat das ${division} beherrscht?`,
    /** The label of the list of eras, for screen readers. */
    eras: 'Die Ären',
    /** The years of an era. Must stay short. */
    span: (from, to) => `${from} bis ${to}`,
    asNo1: (span) => `${years(span)} als unsere Nr.\u00a01`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo, lead) =>
      `Bestes Elo zum Jahresende: ${elo}${lead === null ? '' : ` · größter Vorsprung: ${points(lead)}`}`,
    line: {
      title: 'Die ganze Geschichte auf einer Linie',
      text: 'Ein Quadrat pro Jahr. Die obere Reihe ist unsere Nr.\u00a01. Die untere Reihe sagt, ob derselbe Name auch den letzten Titelkampf der Gewichtsklasse gewonnen hatte.',
    },
    reigns: {
      title: 'Jede Nr.\u00a01, die neueste zuerst',
      text: 'Eine Zeile pro Kämpfer statt eine pro Jahr. Öffne eine Zeile, um jedes Jahr zu sehen.',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed, compared) => `${agreed} von ${compared}`,
        text: 'Jahren mit einem erfassten Titelkampf, in denen unsere Nr.\u00a01 auch den letzten gewonnen hatte.',
      },
      lead: {
        figure: points,
        text: (first, second, year) =>
          `der größte Vorsprung auf unsere Nr.\u00a02: ${first} vor ${second}, ${year}.`,
      },
      names: {
        figure: (fighters) =>
          `${fighters} ${plural('de', fighters, { one: 'Name', other: 'Namen' })}`,
        text: (year) => `am Ende eines Jahres als unsere Nr.\u00a01, seit ${year ?? ''}.`,
      },
    },
    notes: {
      no1: '<strong>Unsere Nr.\u00a01.</strong> Das höchste Elo direkt nach dem letzten Kampf jedes Kämpfers, unter allen, deren letzter Kampf in dieser Gewichtsklasse war und höchstens 18 Monate vor dem Jahresende lag. Wer den jüngsten Titelkampf der Gewichtsklasse gewonnen hat, bleibt in ihr, auch nach einem Kampf in einer anderen.',
      /** `<link>` goes to the page that explains our Elo. */
      title:
        '<strong>Letzter Titelkampf.</strong> Wer den jüngsten Titelkampf der Gewichtsklasse gewonnen hat, Interimstitel eingeschlossen. Niedergelegte oder aberkannte Gürtel erfassen wir nicht, der Name kann also jemandem gehören, der schon weitergezogen war. <link>So funktioniert unser Elo</link>',
    },
  },
};
