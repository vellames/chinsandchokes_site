import type { FighterPhoto } from '../domain/fight';
import type { AnalysedFight, CareerBout } from '../domain/fighter';
import type { Stint } from '../domain/gym';
import type { FighterRating } from '../domain/rating';
import { aFight, aFighter } from './in-memory-fight-repository';

/** A fight of the career seen from corner b, the winner of `aFight()`. The fight's rounds come along. */
export function anAnalysed(overrides: Partial<AnalysedFight> = {}): AnalysedFight {
  const fight = aFight();
  return { fight, corner: 'b', rounds: fight.rounds, elo: null, ...overrides };
}

/** A decision win outside the promotions we cover, over a fighter with no page here. */
export function aBout(overrides: Partial<CareerBout> = {}): CareerBout {
  const { name, shortName, country, photo } = aFighter('Caio Costa');
  return {
    date: '2020-01-02',
    opponent: { name, shortName, country, photo, slug: null },
    eventName: 'Jungle Fight 1',
    result: 'win',
    method: 'decision',
    endRound: 3,
    endSecond: 300,
    ...overrides,
  };
}

/** An active, ranked lightweight. */
export function aRating(overrides: Partial<FighterRating> = {}): FighterRating {
  return {
    elo: 1600,
    asOf: '2026-12-12',
    active: true,
    retired: false,
    division: 'Lightweight',
    divisionRank: 3,
    poundForPoundRank: 20,
    ...overrides,
  };
}

/** A gym the fighter joined in `from` and never left. */
export function aStint(name: string, overrides: Partial<Stint> = {}): Stint {
  return {
    key: name.toLowerCase(),
    name,
    from: 2020,
    to: null,
    current: true,
    main: false,
    seen: null,
    ...overrides,
  };
}

/** The credit of an openly licensed photo behind a drawing. */
export function aPhoto(overrides: Partial<FighterPhoto> = {}): FighterPhoto {
  return {
    url: '/fighters/petr-yan.webp',
    author: 'Jane Doe',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Petr_Yan.jpg',
    ...overrides,
  };
}
