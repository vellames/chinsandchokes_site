import { describe, expect, it } from 'vitest';
import { aStyle } from '../testing/style-fixtures';
import { closestTo, enoughSeen, habitsOf, sideBySide, styleMap, widest } from './style';

describe('enoughSeen', () => {
  it('needs six fights and forty minutes with the positions timed', () => {
    expect(
      enoughSeen(aStyle('Ana Alves', { fights: 6, distance: 2400, clinch: 0, ground: 0 })),
    ).toBe(true);
    expect(enoughSeen(aStyle('Ana Alves', { fights: 5 }))).toBe(false);
    expect(enoughSeen(aStyle('Ana Alves', { distance: 2399, clinch: 0, ground: 0 }))).toBe(false);
  });
});

describe('habitsOf', () => {
  it('counts per 15 minutes, and as shares of the time and of the strikes', () => {
    const habits = habitsOf(
      aStyle('Ana Alves', {
        distance: 900,
        clinch: 300,
        ground: 600,
        control: { back: 180, clinch: 180 },
        controlled: 90,
        strikes: { head: 30, body: 10, leg: 10 },
        taken: 20,
        takedownsTried: 4,
        submissionsTried: 1,
        knockdowns: 2,
      }),
    );

    expect(habits).toMatchObject({
      distance: 0.5,
      ground: 1 / 3,
      control: 0.2,
      controlled: 0.05,
      head: 0.6,
      landed: 25,
      taken: 10,
      takedowns: 2,
      submissions: 0.5,
      knockdowns: 1,
    });
  });

  it('has no share of strikes when none landed', () => {
    expect(habitsOf(aStyle('Ana Alves', { strikes: { head: 0, body: 0, leg: 0 } })).head).toBe(0);
  });
});

/** Ana lives on the ground; Bia nearly as much; Cia stands. */
const ANA = aStyle('Ana Alves', {
  distance: 600,
  clinch: 600,
  ground: 2400,
  control: { back: 1200 },
});
const BIA = aStyle('Bia Braga', {
  distance: 700,
  clinch: 700,
  ground: 2200,
  control: { back: 1000 },
  best: 2250,
});
const CIA = aStyle('Cia Costa', {
  distance: 3000,
  clinch: 300,
  ground: 300,
  control: {},
  best: 2199,
});
const MAN = aStyle('Davi Dias', { women: false, distance: 600, clinch: 600, ground: 2400 });
const ALL = [CIA, ANA, MAN, BIA];

describe('styleMap', () => {
  it('puts the fighter next to the average of the same sex', () => {
    const map = styleMap(ALL, 'ana-alves');

    expect(map?.where.ground).toEqual({ value: 2 / 3, average: expect.closeTo(49 / 108, 5) });
    // Seconds in 15 minutes: 1200, 1000 and 0 in the hour of each one.
    expect(map?.control.back.value).toBe(300);
    expect(map?.control.back.average).toBeCloseTo((300 + 250) / 3);
    expect(map?.controlled.value).toBe(300);
    expect(map?.onGround).toBe('more');
    expect(styleMap(ALL, 'cia-costa')?.onGround).toBe('less');
    expect(styleMap(ALL, 'bia-braga')?.onGround).toBe('same');
  });

  it('says where the significant strikes landed', () => {
    const map = styleMap(
      [aStyle('Ana Alves', { significant: { head: 7, body: 2, leg: 1 } })],
      'ana-alves',
    );

    expect(map?.strikes.head.value).toBe(0.7);
    expect(map?.strikes.leg.average).toBe(0.1);
  });

  it('has nothing on someone we saw too little of', () => {
    expect(styleMap(ALL, 'nobody')).toBeNull();
    expect(styleMap([aStyle('Ana Alves', { fights: 2 })], 'ana-alves')).toBeNull();
  });
});

describe('closestTo', () => {
  it('lists the same sex, closest first, with the share of the others farther away', () => {
    const list = closestTo(ALL, 'ana-alves');

    expect(list.map((s) => [s.style.fighter.slug, s.star, s.closerThan])).toEqual([
      ['bia-braga', true, 0.5],
      ['cia-costa', false, 0],
    ]);
  });

  it('says the habit that sets each one apart the most', () => {
    const [, cia] = closestTo(ALL, 'ana-alves');

    expect(cia?.gap.more).toBe(cia?.gap.habit === 'distance');
  });

  it('is empty for someone we saw too little of', () => {
    expect(closestTo(ALL, 'nobody')).toEqual([]);
  });
});

describe('sideBySide', () => {
  it('puts both on a line from the lowest to the highest, widest difference last', () => {
    const lines = sideBySide(ALL, 'ana-alves', 'cia-costa');

    expect(lines).toHaveLength(7);
    const ground = lines.find((l) => l.habit === 'ground');
    expect([ground?.a.place, ground?.b.place]).toEqual([1, 0]);
    const spread = lines.map((l) => Math.abs(l.a.place - l.b.place));
    expect(spread).toEqual([...spread].sort((x, y) => x - y));
  });

  it('gives the numbers where two differ the most', () => {
    expect(widest(ALL, 'ana-alves', 'cia-costa', 2)).toHaveLength(2);
  });
});
